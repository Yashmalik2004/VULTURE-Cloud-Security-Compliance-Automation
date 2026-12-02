import React from 'react'

export default function Card({ children, className = '', ...props }) {
  return (
    <div className={`bg-vulture-surface border border-vulture-border rounded-xl p-5 ${className}`} {...props}>
      {children}
    </div>
  )
}
