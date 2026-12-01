export type MegaMenuKey = 'products' | 'manufacturers'

export interface NavItem {
  label: string
  to: string
  mega?: MegaMenuKey
}

export const primaryNav: NavItem[] = [
  { label: 'Products', to: '/products', mega: 'products' },
  { label: 'Manufacturers', to: '/manufacturers', mega: 'manufacturers' },
  { label: 'Who We Serve', to: '/who-we-serve' },
  { label: 'Resources', to: '/resources' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]
