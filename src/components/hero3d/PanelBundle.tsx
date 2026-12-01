import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion, type MotionValue } from 'framer-motion'
import { asset } from '@/lib/asset'
import { cn } from '@/lib/cn'

const PanelBundleScene = lazy(() => import('./PanelBundleScene'))

const hasWebGL = () => {
  try {
    const c = document.createElement('canvas')
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

interface Props {
  progress: MotionValue<number>
  className?: string
}

/**
 * Hero 3D object. The three.js scene is code-split and loads after first paint,
 * so it never blocks the page. A pre-rendered still shows until the scene is
 * ready, and stays as the fallback where WebGL is unavailable.
 */
export const PanelBundle = ({ progress, className }: Props) => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.05 })
  const reduce = Boolean(useReducedMotion())
  const [canRender, setCanRender] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!hasWebGL()) return
    // Defer the 3D bundle until the browser is idle after first paint
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number }
    const start = () => setCanRender(true)
    if (w.requestIdleCallback) w.requestIdleCallback(start)
    else window.setTimeout(start, 200)
  }, [])

  return (
    <div ref={ref} className={cn('relative', className)}>
      <img
        src={asset('images/hero-bundle-poster.webp')}
        alt=""
        aria-hidden
        width={1200}
        height={1000}
        className={cn(
          'absolute inset-0 h-full w-full object-contain transition-opacity duration-700',
          ready ? 'opacity-0' : 'opacity-100',
        )}
      />
      {canRender && (
        <Suspense fallback={null}>
          <div className={cn('absolute inset-0 transition-opacity duration-700', ready ? 'opacity-100' : 'opacity-0')}>
            <PanelBundleScene progress={progress} reduce={reduce} active={inView} onReady={() => setReady(true)} />
          </div>
        </Suspense>
      )}
    </div>
  )
}
