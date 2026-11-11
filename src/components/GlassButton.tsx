import type { AnchorHTMLAttributes } from 'react'
import { Link, type LinkProps } from 'react-router'

type GlassButtonProps = LinkProps | (AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })

export function GlassButton({ children, className = '', ...props }: GlassButtonProps) {
  if ('href' in props) {
    return <a className={`glass-button ${className}`} {...props}>{children}</a>
  }
  return <Link className={`glass-button ${className}`} {...props}>{children}</Link>
}
