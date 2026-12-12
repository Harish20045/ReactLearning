import React, { useEffect, useState } from 'react'
import { Card,CardImage,CardTitle,CardDescription,CardRating } from './12.DesignPattern/CompoundPattern/Card'
import axios from 'axios'
import './App.css'

const App = () => {
  const[data,setData] = useState([])
  useEffect(()=>{
    axios.get('https://fakestoreapi.com/products')
    .then((res)=>setData(res.data))
  },[])
  return (
    <div className='App'>
      {
        data.map((item,index)=>{
          return(
             <Card>
               <CardTitle title={item.title}/>
                <CardImage src={item.image}/>
                <CardDescription description={item.description}/>
                <CardRating rating={item.rating.rate}/>
             </Card>
          )
        })
      }
    </div>
  )
}

export default App