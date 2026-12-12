import React from 'react'
import './index.scss'

const index = ({handleNextPage,handlePrevPage,currentPage}) => {
  return (
    <div className='Pagination'>
        <button onClick={handlePrevPage}>Prev</button>
        <span>{currentPage}</span>
        <button onClick={handleNextPage}>Next</button>
      </div>
  )
}

export default index