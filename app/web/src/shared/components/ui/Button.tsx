import { type ReactNode } from 'react'

type ButtonProps = {
  onClick?: () => void,
  children: ReactNode,
  title?: string,
  disabled?: boolean,
  type?: 'button' | 'submit' | 'reset',
  loading?: boolean,
  variant?: 'text' | 'contained' | 'outlined' | 'ghost' | 'nav',
  className?: string,
}

function Button({
  onClick = () => {},
  children,
  title,
  disabled = false,
  type = 'button',
  loading = false,
  variant = 'contained',
  className = '',
}: ButtonProps) {
  const baseClassName =
    'inline-flex items-center justify-center gap-2 rounded-2xl border text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent disabled:pointer-events-none disabled:opacity-50'

  const variantClassName = {
    text: 'border-transparent bg-transparent px-3 py-2 text-cyan-700 hover:bg-cyan-50 dark:text-cyan-200 dark:hover:bg-white/5',
    contained:
      'border-cyan-500/20 bg-cyan-600 px-4 py-2.5 text-white shadow-lg shadow-cyan-600/20 hover:bg-cyan-500',
    outlined:
      'border-slate-300 bg-transparent px-4 py-2.5 text-slate-700 hover:border-slate-400 hover:bg-slate-100 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/5',
    ghost:
      'border-slate-200 bg-slate-100 px-4 py-2.5 text-slate-700 hover:border-cyan-300 hover:bg-slate-200 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-cyan-300/40 dark:hover:bg-white/10',
    nav:
      'w-full border-slate-200 bg-white px-4 py-3 text-left text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-white/20 dark:hover:bg-white/10',
  }[variant]

  return (
    <button
      onClick={onClick}
      title={title}
      disabled={disabled}
      type={type}
      className={`${baseClassName} ${variantClassName} ${className}`}
    >
      {loading ? 'Loading...' : children}
    </button>
  )
}

export default Button