import React from 'react'

const Button = (props) => {
    let className = `btn btn-${props.className} p-2`
    let icon = `bi bi-${props.icon} mx-2`
  return (
      <button className={className} onClick={props.func}>
        {props.text}
        <i className={icon}></i>
      </button>
  )
}

export default Button