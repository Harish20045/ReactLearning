import React, { useState } from 'react'

const App = () => {

  const[state,setState] = useState([]) 

 const countries = [
        {name:'India',states:[{name:"Karnataka"},{name:"Tamilnadu"}]},
        {name:'Pakistan',states:[{name:"lahore"},{name:"Siria"}]},
        {name:'America',states:[{name:"LosAngels"},{name:"SansFransisco"}]},
        {name:'United Kingdom',states:[{name:"London"},{name:"ireland"}]},
        {name:'Africa',states:[{name:"kenya"},{name:"Tanzania"}]},
    ]



function handleChange(e){
   setState(countries.find((item,index)=>item.name === e.target.value).states)
}

  return (
    <div>
      <select onChange={handleChange}>
        {
        countries.map((item,index)=>{
          return(
            <option key={index}>{item.name}</option>
          )
        })
       }
      </select>
      <select>
        {
          state.map((item,index)=>{
            return(
              <option key={index}>{item.name}</option>
            )
          })
        }
      </select>
    </div>
  )
}
export default App