import React from 'react'

const FormLabel = ({ children, htmlFor, className = '', ...props }) => {
  const baseClasses = 'block text-sm font-medium text-text-primary mb-1'
  
  return (
    <label
      htmlFor={htmlFor}
      className={`${baseClasses} ${className}`}
      {...props}
    >
      {children}
    </label>
  )
}

export default FormLabel