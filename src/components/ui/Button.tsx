import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'secondary' | 'ghost'
type Tone = 'light' | 'dark'
type Size = 'md' | 'lg'

interface BaseProps {
  variant?: Variant
  /** Surface the button sits on */
  tone?: Tone
  size?: Size
  arrow?: boolean
  icon?: ReactNode
  className?: string
  children: ReactNode
}

const styles = (variant: Variant, tone: Tone, size: Size) =>
  cn(
    'group/btn relative inline-flex items-center justify-center gap-3 font-sans font-semibold whitespace-nowrap',
    'transition-[background-color,color,border-color,box-shadow] duration-150 ease-out select-none',
    'disabled:pointer-events-none disabled:opacity-50',
    size === 'md' ? 'h-12 px-5 text-[0.9375rem]' : 'h-14 px-7 text-base',
    variant === 'primary' && 'bg-brass text-ink hover:bg-[#c7a56b] active:bg-[#a8854c]',
    variant === 'secondary' &&
      (tone === 'dark'
        ? 'border border-paper/40 text-paper hover:border-paper hover:bg-paper/5'
        : 'border border-ink/30 text-ink hover:border-ink hover:bg-ink/[0.03]'),
    variant === 'ghost' &&
      (tone === 'dark'
        ? 'h-auto px-0 text-brass underline-offset-[6px] hover:underline'
        : 'h-auto px-0 text-brass-700 underline-offset-[6px] hover:underline'),
  )

const Inner = ({ children, arrow, icon }: Pick<BaseProps, 'children' | 'arrow' | 'icon'>) => (
  <>
    {icon}
    <span>{children}</span>
    {arrow && (
      <ArrowRight
        aria-hidden
        className="size-[1.05em] transition-transform duration-200 ease-out group-hover/btn:translate-x-1 motion-reduce:transition-none"
        strokeWidth={2}
      />
    )}
  </>
)

export type ButtonLinkProps = BaseProps & Omit<LinkProps, 'className' | 'children'>

export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  ({ variant = 'primary', tone = 'light', size = 'md', arrow, icon, className, children, ...rest }, ref) => (
    <Link ref={ref} className={cn(styles(variant, tone, size), className)} {...rest}>
      <Inner arrow={arrow} icon={icon}>
        {children}
      </Inner>
    </Link>
  ),
)
ButtonLink.displayName = 'ButtonLink'

export type ButtonProps = BaseProps & Omit<ComponentPropsWithoutRef<'button'>, 'className' | 'children'>

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', tone = 'light', size = 'md', arrow, icon, className, children, type = 'button', ...rest }, ref) => (
    <button ref={ref} type={type} className={cn(styles(variant, tone, size), className)} {...rest}>
      <Inner arrow={arrow} icon={icon}>
        {children}
      </Inner>
    </button>
  ),
)
Button.displayName = 'Button'
