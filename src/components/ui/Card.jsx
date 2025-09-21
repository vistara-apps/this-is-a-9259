import React from 'react'

const Card = ({ children, className = '', variant = 'default', ...props }) => {
  const baseClasses = 'bg-surface rounded-lg shadow-card'
  
  const variants = {
    default: '',
    highlighted: 'ring-2 ring-primary ring-opacity-50'
  }
  
  const classes = `${baseClasses} ${variants[variant]} ${className}`
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}

export default Card