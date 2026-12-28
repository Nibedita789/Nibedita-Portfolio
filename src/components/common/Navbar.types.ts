export interface NavLinkItem {
  label: string
  href: string
}

export interface NavbarProps {
  brand: string
  links: NavLinkItem[]
  actionLabel?: string
  onAction?: () => void
}
