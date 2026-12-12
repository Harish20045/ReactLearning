
import React from 'react'
import './index.scss'

const Button = ({ title, onClick,  variant = "primary" }) => {
  return (
    <button
      className={`movie-btn ${variant}`}
      onClick={onClick}
    >
      {title}
    </button>
  )
}

export default Button