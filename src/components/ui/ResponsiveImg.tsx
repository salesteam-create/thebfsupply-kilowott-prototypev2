import type { ImgHTMLAttributes } from 'react'
import type { ResponsiveImage } from '@/content/types'
import { cn } from '@/lib/cn'
import { asset } from '@/lib/asset'

interface Props extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'alt'> {
  image: ResponsiveImage
  sizes: string
  priority?: boolean
  /** Include the 2400w source (hero only) */
  large?: boolean
}

/** Self-hosted WebP with 800w / 1600w (and optional 2400w) sources. */
export const ResponsiveImg = ({ image, sizes, priority, large, className, ...rest }: Props) => {
  const base = asset(image.base)
  const srcSet = [`${base}-800.webp 800w`, `${base}-1600.webp 1600w`]
  if (large) srcSet.push(`${base}-2400.webp 2400w`)
  return (
    <img
      src={`${base}-1600.webp`}
      srcSet={srcSet.join(', ')}
      sizes={sizes}
      alt={image.alt}
      width={1600}
      height={Math.round(1600 / image.ratio)}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      className={cn('h-full w-full object-cover', className)}
      {...rest}
    />
  )
}
