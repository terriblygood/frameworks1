import { cn } from '../../lib/cn'
import type { ButtonHTMLAttributes } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost'
}

function Button({ className, variant = 'primary', ...props }: Props) {
  const base = 'inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 disabled:opacity-50 disabled:cursor-not-allowed'
  const styles = {
    primary: 'bg-brand-500 hover:bg-brand-600 text-white',
    secondary: 'bg-neutral-800 hover:bg-neutral-700 text-white',
    ghost: 'bg-transparent hover:bg-neutral-900 text-neutral-200'
  }[variant]
  return <button className={cn(base, styles, className)} {...props} />
}

export default Button


