import React,{useRef} from 'react'

const App = () => {
  const InputRef = useRef()

  function handleClick(){
    alert("Hello")
    console.log(InputRef.current.focus())
    console.log(InputRef.current.value);
    
  }

  return (
    <div>
      <input ref={InputRef}  type="text" placeholder="Enter text" />
      <button onClick={handleClick}>Submit</button>
    </div>
  )
}

export default App