import React ,{useState}from 'react'

const App = () => {
  const[state,setState] = useState(0)

  function handleAdd(){
    setState(state+1)
  }

    function handleSub(){
    setState(state-1)
  }


  return (
    <div>
      <h1>Count:{state}</h1>
      <button onClick={handleAdd}>Add</button>
      <button onClick={handleSub}>Sub</button>
    </div>
  )
}

export default App