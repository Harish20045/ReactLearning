import React, { useEffect, useState } from 'react'

const App = () => {
  const[count,setCount]= useState(0)
  const[name,setName] = useState("")

  useEffect(()=>{
    document.title = `${count}`
     console.log("Can u see me");
  },[count])

  function handleAdd(){
    setCount(count+1)
  }
  

  return (
    <div>
      <h1>{count}{name}</h1>
      <input onChange={(e)=>setName(e.target.value)} type="text" />
      <br/>
      <button onClick={handleAdd}>+</button>
    </div>
  )
}

export default App