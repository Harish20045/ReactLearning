import React,{useState,useEffect} from 'react'
import './index.css'

const App = () => {
   const[data,setData] = useState([])
   const[search,setSearch] = useState("")
   const[currentPage,setCurrentPage] = useState(1)
   const[debounce,setDebounce] = useState("")


   useEffect(()=>{
    fetch(`https://pixabay.com/api/?key=58921048-2488ebc16f44d80fb7d6ffbf4&q=${debounce}&image_type=photo&per_page=15&page=${currentPage}`)
    .then(res=>res.json())
    .then(d=>setData(d.hits))
   },[debounce,currentPage])

   useEffect(()=>{
    const timer = setTimeout(()=>{
      setDebounce(search)
    },2000)
    return ()=>clearTimeout(timer)
   },[search])

   function handleNext(){
    setCurrentPage(currentPage+1)
   }

   function handlePrev(){
    setCurrentPage(currentPage-1)
   }

  return (
    <div>
      <input value={search} onChange={(e)=>setSearch(e.target.value)} type="text" placeholder='Search...' />
      <section className='img-container'>
        {
        data.map((item,index)=>{
          return(
            <img key={item.id} src={item.previewURL}  />
          )
        })
      }
      </section>
      <button onClick={handlePrev}>Prev</button>
      <span>{currentPage}</span>
      <button onClick={handleNext}>Next</button>
    </div>
  )
}

export default App