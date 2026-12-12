import React from 'react'
import ChildA from './ChildA'

const App = () => {
  
  const name = "Sudesh Gowda"
  
  return (
    <div>
      <ChildA name={name}/>
    </div>
  )
}

export default App