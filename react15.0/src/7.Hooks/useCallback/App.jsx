import React, { useCallback, useState } from 'react'
import Child from './Child'

const App = () => {
  const[count,setCount] = useState(0)

  function handleCount(){
    setCount(count+1)
  }

  const darktheme = useCallback(()=>{
    document.body.style.background="black"
    document.body.style.color="white"
  },[])



  return (
    <div>
      <h1>{count}</h1>
      <button onClick={handleCount}>Incre</button>
      <Child darktheme={darktheme} />
    </div>
  )
}

export default App