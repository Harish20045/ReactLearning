import React,{useState,useEffect} from 'react'
import './index.css'

const App = () => {
  const[data,setData] = useState([])
  const[search,setSearch] = useState("")
  useEffect(()=>{
    fetch("https://fakestoreapi.com/products")
    .then((res)=>res.json())
    .then((d)=>setData(d))
  },[])

  return (
    <div>
      <input onChange={(e)=>setSearch(e.target.value)} placeholder="Search products..."/>
      <section>
        {data.filter((item,index)=>item.title.toLowerCase().includes(search.toLowerCase())).map((item,index)=>{
          return(
            <div className='card' key={item.id}>
              <img src={item.image}/>
              <div className="title">{item.title}</div>
              <div className="Category">{item.category}</div>
              <div className="price">{item.price}</div>
              <button>Add Cart</button>
            </div>
          )
        })}
      </section>
    </div>
  )
}

export default App