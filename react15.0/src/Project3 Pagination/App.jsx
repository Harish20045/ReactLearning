import React, { useState } from 'react'
import Data from './Project3 Pagination/data.json'

const App = () => {
  const[currentPage,setCurrentPage] = useState(1)

  const recordsPerPage = 10;
  const TotalPages = Math.ceil(Data.length / recordsPerPage)

  function getRecords(){
     const startIndex =  (currentPage-1)*recordsPerPage
     const endIndex = startIndex + recordsPerPage
     return Data.slice(startIndex,endIndex)  
  }

  function handlePrev(){
    setCurrentPage(currentPage -1)
  }

  function handleNext(){
    setCurrentPage(currentPage +1)
  }

  return (
    <div>
      {
        getRecords().map((item,index)=>{
          return(
            <div>
             {item.id} - {item.name}
            </div>
          )
        })
      }
      <button disabled = {currentPage === 1} onClick={handlePrev}>Prev</button>
      <span>{currentPage} / {TotalPages}</span>
      <button disabled={currentPage===TotalPages} onClick={handleNext}>Next</button>
    </div>
  )
}

export default App