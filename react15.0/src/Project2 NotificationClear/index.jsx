import React, { useState } from 'react'

const App = () => {
  const data = [{name:"suraj",age:25},{name:"Kavitha",age:30},{name:"Kiran",age:29}]

  const [bData,setBdata] = useState(data)

  function handleClear(){
    setBdata([])
  }

  return (
    <div>
      <h1>Today's Birthday {bData.length}</h1>
      {
        bData.map((item,index)=>{
          return(
            <div>
              <div>{item.name}{item.age}</div>
            </div>
          )
        })
      }
      <button onClick={handleClear}>Clear</button>
    </div>

  )
}
export default App