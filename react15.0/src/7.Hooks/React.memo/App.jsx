import React, { useState } from 'react'
import Child from './Child'

const App = () => {
  const[count,setCount] = useState(0)

  function handleCount(){
    setCount(count+1)
  }

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={handleCount}>Incre</button>
      <Child/>
    </div>
  )
}

export default App