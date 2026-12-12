import React from 'react'
import { Link } from 'react-router-dom'
import {Card,CardImage,CardDescription,CardReleaseDate,CardTtile} from '../../UiLayouts/Card/index'
import Pagination from '../../UiLayouts/Pagination'
import { formatDate } from '../../utils/formatDate'
import './index.scss'

const index = ({movie,handleNextPage,handlePrevPage,currentPage}) => {
  return (
    <div>
        <section className='Card-Container'>
        {
        movie.map((item,index)=>{
        return(
        <Card key={item.id}>
        <Link to={`/movie/${item.id}`}><CardImage src={`https://image.tmdb.org/t/p/original${item.poster_path}`}/></Link>
        <CardTtile title={item.original_title}/>
        <CardDescription description={item.overview}/>
        <CardReleaseDate releaseDate={formatDate(item.release_date)}/>
         </Card>
          )
        })
      }
      </section>
      <Pagination handleNextPage={handleNextPage} handlePrevPage={handlePrevPage} currentPage={currentPage}/>
    </div>
  )
}

export default index