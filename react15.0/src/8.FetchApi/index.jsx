import React, { useEffect, useState } from 'react'

const App = () => {
  const[data,setData] = useState([])

  useEffect(()=>{
    fetch("https://fakestoreapi.com/products")
    .then((res)=>res.json())
    .then((d)=>setData(d))
  },[])

  console.log(data);
  
  return (
    <div>
      {
        data.map((item,index)=>{
          return(
            <div>
              {item.title}
            </div>
          )
        })
      }
    </div>
  )
}

export default App