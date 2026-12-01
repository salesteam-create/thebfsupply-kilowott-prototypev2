import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import type { MotionValue } from 'framer-motion'

/*
 * A delivery bundle of standing seam metal panels, banded with orange shipping
 * straps and resting on timber dunnage. Scroll progress (0..1) turns the bundle,
 * releases the straps and fans the panels apart.
 *
 * Geometry is built procedurally (no model files): one extruded standing seam
 * cross-section, reused for every panel.
 */

const PANEL_W = 1.3
const PANEL_L = 4.2
const SEAM_H = 0.1
const SEAM_W = 0.032
const SHEET_T = 0.014
const STACK_GAP = 0.125

/** Panel finishes: zinc grey, charcoal and the Blackforest brass, as a colour range. */
const FINISHES = ['#9ea3a6', '#2b2c2a', '#8f9497', '#b8955a', '#a7acaf', '#3a3b38', '#c3c7c9']

const SIGNAL = '#ff5a1f'

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

function usePanelGeometry() {
  return useMemo(() => {
    const s = new THREE.Shape()
    const half = PANEL_W / 2
    s.moveTo(-half, 0)
    s.lineTo(half, 0)
    s.lineTo(half, SEAM_H)
    s.lineTo(half - SEAM_W, SEAM_H)
    s.lineTo(half - SEAM_W, SHEET_T)
    // two shallow stiffening ribs in the pan
    const ribs = [0.22, -0.22]
    ribs.forEach((x) => {
      s.lineTo(x + 0.03, SHEET_T)
      s.lineTo(x + 0.015, SHEET_T + 0.008)
      s.lineTo(x - 0.015, SHEET_T + 0.008)
      s.lineTo(x - 0.03, SHEET_T)
    })
    s.lineTo(-half + SEAM_W, SHEET_T)
    s.lineTo(-half + SEAM_W, SEAM_H)
    s.lineTo(-half, SEAM_H)
    s.closePath()
    const g = new THREE.ExtrudeGeometry(s, {
      depth: PANEL_L,
      bevelEnabled: true,
      bevelThickness: 0.004,
      bevelSize: 0.003,
      bevelSegments: 1,
      curveSegments: 4,
    })
    g.translate(0, 0, -PANEL_L / 2)
    g.computeVertexNormals()
    return g
  }, [])
}

interface BundleProps {
  progress: MotionValue<number>
  reduce: boolean
}

function Bundle({ progress, reduce }: BundleProps) {
  const group = useRef<THREE.Group>(null)
  const panels = useRef<(THREE.Mesh | null)[]>([])
  const straps = useRef<THREE.Group>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const geometry = usePanelGeometry()

  const materials = useMemo(
    () =>
      FINISHES.map(
        (c) =>
          new THREE.MeshStandardMaterial({
            color: c,
            metalness: c === '#2b2c2a' || c === '#3a3b38' ? 0.55 : 0.85,
            roughness: c === '#b8955a' ? 0.32 : 0.38,
            envMapIntensity: 1.1,
          }),
      ),
    [],
  )
  const strapMat = useMemo(() => new THREE.MeshStandardMaterial({ color: SIGNAL, roughness: 0.55, metalness: 0.05 }), [])
  const woodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#8a6a45', roughness: 0.9, metalness: 0 }), [])

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  const stackHeight = FINISHES.length * STACK_GAP

  useFrame((state, delta) => {
    const g = group.current
    if (!g) return
    const p = reduce ? 0 : clamp01(progress.get())
    const t = state.clock.elapsedTime

    // Turn: idle drift + scroll rotation + pointer parallax (damped)
    const idle = reduce ? 0 : Math.sin(t * 0.25) * 0.06
    const targetY = -0.62 + easeInOut(p) * 1.25 + idle + pointer.current.x * 0.08
    const targetX = 0.32 - easeInOut(p) * 0.18 + pointer.current.y * 0.04
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 4, delta)
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 4, delta)
    g.position.y = THREE.MathUtils.damp(g.position.y, -0.35 + (reduce ? 0 : Math.sin(t * 0.6) * 0.03), 3, delta)

    // Straps release in the first part of the scroll
    const release = clamp01(p / 0.25)
    if (straps.current) {
      straps.current.scale.setScalar(1 + release * 0.35)
      straps.current.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return
        const m = o.material as THREE.MeshStandardMaterial
        m.opacity = 1 - release
        m.transparent = release > 0
      })
      straps.current.visible = release < 0.99
    }

    // Panels fan apart after the straps release
    const fan = easeInOut(clamp01((p - 0.15) / 0.75))
    panels.current.forEach((mesh, i) => {
      if (!mesh) return
      const centred = i - (FINISHES.length - 1) / 2
      const baseY = i * STACK_GAP
      mesh.position.y = THREE.MathUtils.damp(mesh.position.y, baseY + fan * i * 0.26, 6, delta)
      mesh.position.x = THREE.MathUtils.damp(mesh.position.x, fan * centred * 0.16, 6, delta)
      mesh.rotation.y = THREE.MathUtils.damp(mesh.rotation.y, fan * centred * 0.11, 6, delta)
    })
  })

  return (
    <group ref={group} rotation={[0.32, -0.62, 0]} position={[0, -0.35, 0]}>
      {FINISHES.map((_, i) => (
        <mesh
          key={i}
          ref={(m) => {
            panels.current[i] = m
          }}
          geometry={geometry}
          material={materials[i]}
          position={[0, i * STACK_GAP, 0]}
        />
      ))}

      {/* Shipping straps */}
      <group ref={straps}>
        {[-1.3, 1.3].map((z) => (
          <group key={z} position={[0, 0, z]}>
            {[
              { p: [0, stackHeight + 0.02, 0], s: [PANEL_W + 0.06, 0.012, 0.07] },
              { p: [0, -0.05, 0], s: [PANEL_W + 0.06, 0.012, 0.07] },
              { p: [PANEL_W / 2 + 0.03, stackHeight / 2 - 0.015, 0], s: [0.012, stackHeight + 0.08, 0.07] },
              { p: [-PANEL_W / 2 - 0.03, stackHeight / 2 - 0.015, 0], s: [0.012, stackHeight + 0.08, 0.07] },
            ].map((b, j) => (
              <mesh key={j} position={b.p as [number, number, number]} material={strapMat.clone()}>
                <boxGeometry args={b.s as [number, number, number]} />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* Timber dunnage */}
      {[-1.5, 0, 1.5].map((z) => (
        <mesh key={z} position={[0, -0.12, z]} material={woodMat}>
          <boxGeometry args={[PANEL_W + 0.25, 0.12, 0.16]} />
        </mesh>
      ))}
    </group>
  )
}

function Environment() {
  const { gl, scene } = useThree()
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env
    return () => {
      env.dispose()
      pmrem.dispose()
    }
  }, [gl, scene])
  return null
}

interface SceneProps {
  progress: MotionValue<number>
  reduce: boolean
  /** Pause rendering when off screen */
  active: boolean
  onReady?: () => void
}

export default function PanelBundleScene({ progress, reduce, active, onReady }: SceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [5, 3.15, 6.85], fov: 30, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl, camera }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.05
        camera.lookAt(0, 0.6, 0)
        onReady?.()
      }}
      aria-hidden
    >
      <Environment />
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 3]} intensity={1.6} />
      <directionalLight position={[-5, 2, -2]} intensity={0.5} color="#dfe6ea" />
      <Bundle progress={progress} reduce={reduce} />
    </Canvas>
  )
}
