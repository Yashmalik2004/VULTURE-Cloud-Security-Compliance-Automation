import React from 'react'

export default function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-vulture-border text-vulture-muted',
    primary: 'bg-blue-500/10 text-vulture-primary-light',
    success: 'bg-green-500/10 text-vulture-success',
    warning: 'bg-yellow-500/10 text-vulture-warning',
    danger: 'bg-red-500/10 text-vulture-danger',
    info: 'bg-slate-500/10 text-vulture-muted',
  }
  
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}
