import React, { useEffect, useState } from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import useDebounce from './Project8 Movie/Hooks/useDebounce'
import Navbar from './Project8 Movie/UiLayouts/Navbar'
import Home from './Project8 Movie/Pages/Home'
import Tv from './Project8 Movie/Pages/Tv'
import Trending from './Project8 Movie/Pages/Trending'
import MovieDetails from './Project8 Movie/Pages/MovieDetails'
import Footer from './Project8 Movie/UiLayouts/Footer'
import { fetchPopularMovies,fetchSearchMovies,fetchPopularTv, fetchTrendingMovies } from './Project8 Movie/Api'
import './App.scss'


const App = () => {

  const[movie,setMovie] = useState([])
  const[tv,setTv] = useState([])
  const[trending,setTrending] = useState([])
  const[search,setSearch] = useState("")
  const[currentPage,setCurrentPage] = useState(1)
 

  const {debounceSearch} = useDebounce(search)


  useEffect(() => {
  if (debounceSearch === "") {
    Promise.all([
      fetchPopularMovies(currentPage),
      fetchPopularTv(currentPage),
      fetchTrendingMovies(currentPage)
    ])
    .then(([movieRes, tvRes,trend]) => {
      setMovie(movieRes?.results)
      setTv(tvRes?.results)
      setTrending(trend?.results)
    })

  } else {
    fetchSearchMovies(debounceSearch)
      .then(res => setMovie(res?.results))
  }
}, [currentPage, debounceSearch])
  


  function handleNextPage(){
    setCurrentPage(currentPage+1)
  }


  function handlePrevPage(){
    setCurrentPage(currentPage-1)
  }

  return (
    <div>
      <BrowserRouter>
      <Navbar search={search} setSearch={setSearch}/>
      <Routes>
        <Route path='/' element={
          <Home 
          handleNextPage={handleNextPage} 
          handlePrevPage={handlePrevPage} 
          currentPage={currentPage} 
          movie={movie}/>}/>
          <Route path='/trending' element={ 
          <Trending 
          handleNextPage={handleNextPage} 
          handlePrevPage={handlePrevPage} 
          currentPage={currentPage} 
          movie={trending}/>}/>
          <Route path='/tv' element={
          <Tv
          handleNextPage={handleNextPage} 
          handlePrevPage={handlePrevPage} 
          currentPage={currentPage} 
          movie={tv}/>}/>
          <Route path='/movie/:id' element={<MovieDetails/>}/>
      </Routes>
       <Footer/>
      </BrowserRouter>
    </div>
  )
}
export default App