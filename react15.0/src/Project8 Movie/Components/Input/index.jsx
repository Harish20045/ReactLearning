import React from 'react'
import './index.scss'

const Input = ({ 
  type = "text",
  placeholder,
  value,
  onChange,
  name,
}) => {
  return (
    <div className="movie-input">
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  )
}

export default Input
