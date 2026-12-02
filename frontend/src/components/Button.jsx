import React from 'react'

export default function Button({ children, variant = 'primary', className = '', disabled, ...props }) {
  const variants = {
    primary: 'bg-vulture-primary text-white hover:bg-blue-600',
    danger: 'border border-vulture-danger text-vulture-danger hover:bg-vulture-danger hover:text-white',
    ghost: 'text-vulture-muted hover:text-vulture-text',
    outline: 'border border-vulture-border-light text-vulture-text hover:border-vulture-primary',
  }
  
  return (
    <button
      className={`px-5 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}
