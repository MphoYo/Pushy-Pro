
import React from 'react'
import clsx from 'clsx'
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'default'|'outline'|'ghost', size?: 'sm'|'md'|'lg' }
export default function Button({ className, variant='default', size='md', ...rest }: Props) {
  const base = 'inline-flex items-center justify-center rounded-xl font-medium transition border select-none'
  const variants = { default: 'bg-black text-white border-black hover:opacity-90', outline: 'bg-white text-black border-neutral-300 hover:bg-neutral-50', ghost: 'bg-transparent border-transparent hover:bg-neutral-100' }
  const sizes = { sm:'px-2.5 py-1.5 text-sm', md:'px-3.5 py-2', lg:'px-5 py-3 text-base' }
  return <button className={clsx(base, variants[variant], sizes[size], className)} {...rest} />
}
