import React from 'react'

const Navbar = ({name,dark}) => {
  return (
    <div>
        <h1>My name is {name} </h1>
        <button onClick={dark}>Dark</button>
    </div>
  )
}

export default Navbar