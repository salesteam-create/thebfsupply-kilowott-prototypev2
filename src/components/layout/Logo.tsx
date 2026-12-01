import { Link } from 'react-router'
import { cn } from '@/lib/cn'
import { asset } from '@/lib/asset'

interface LogoProps {
  tone: 'light' | 'dark'
  className?: string
  onClick?: () => void
}

/** Existing Blackforest wordmark. `tone` is the surface colour: dark surface uses the white logo. */
export const Logo = ({ tone, className, onClick }: LogoProps) => (
  <Link to="/" aria-label="Blackforest Supply, home" className={cn('inline-flex min-h-11 shrink-0 items-center', className)} onClick={onClick}>
    <img
      src={asset(tone === 'dark' ? 'brand/logo-horizontal-white.png' : 'brand/logo-horizontal-ink.png')}
      alt=""
      width={900}
      height={125}
      className="h-[22px] w-auto sm:h-[26px]"
    />
  </Link>
)
