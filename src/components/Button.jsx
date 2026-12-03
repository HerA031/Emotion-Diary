import React from 'react'
import './Button.css'

const Button = ({text, type, onClick}) => {
  return (
    <div onClick={onClick} className={`Button ${type}`}>
        {text}
    </div>
  )
}

export default Button