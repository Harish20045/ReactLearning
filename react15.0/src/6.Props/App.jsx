import React from 'react'
import Navbar from './6.Props/Navbar'

const App = () => {

  const name = "Sudesh Gowda"

  function dark(){
    document.body.style.background="black"
    document.body.style.color= "white"
  }

  return (
    <div>
      <Navbar dark={dark} name={name}/>
    </div>
  )
}

export default App