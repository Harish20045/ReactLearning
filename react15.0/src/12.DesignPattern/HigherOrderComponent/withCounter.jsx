import React,{useState} from 'react'

const withCounter = (OriginalComponent) => {
  return function NewComponent(){
     const[count,setCount] = useState(0)
    
      function handleAdd(){
        setCount(count+1)
      }
    
     return(
        <OriginalComponent count={count} handleAdd={handleAdd}/>
     )
  }
}

export default withCounter