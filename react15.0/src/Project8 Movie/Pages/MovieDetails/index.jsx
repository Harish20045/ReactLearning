import React, { useEffect, useState } from 'react'
import { useParams,useNavigate } from 'react-router-dom'
import YouTube from 'react-youtube';
import {fetchMovieCast, fetchMovieDeatils,fetchMovieTrailer} from '../../Api/index'
import Button from '../../Components/Button'
import Modal from '../../Components/Modal'
import useModal from '../../Hooks/useModal'
import './index.scss'

const index = () => {
    const {id} = useParams()
    const navigate = useNavigate()
    const { isOpen, openModal, closeModal } = useModal()
    const[details,setDeatils] = useState({})
    const[trailer,setTrailer] = useState([])
    const[cast,setCast] = useState([])

useEffect(() => {
    Promise.all([
        fetchMovieDeatils(id),
        fetchMovieTrailer(id),
        fetchMovieCast(id)
    ])
    .then(([detailsRes, trailerRes,castRes]) => {
        setDeatils(detailsRes)
        setTrailer(trailerRes.results[0])
        setCast(castRes.cast)
    })
    .catch(err => console.log(err))

}, [id])


function handleBack(){
    navigate('/')
}




  
    
    
  return (
    <div className='details'>
        <div className='right-details'>
            <img src={`https://image.tmdb.org/t/p/original${details.backdrop_path}`}/>
        </div>
        <div className='left-deatils'>
            <div className='d-title'>{details.original_title}</div>
            <div className='d-overview'>{details.overview}</div>
            <Button onClick={openModal} title={"Watch Trailer"}></Button>
            <Button onClick={handleBack} title={"Back"}></Button>
        </div>
        <div className='cast-details'>
             {
            cast.slice(0,6).map((item,index)=>{
                return(
                <img className='cast-img' src={`https://image.tmdb.org/t/p/original${item.profile_path}`}/>
                )
            })
        }
        </div>
         <Modal
                isOpen={isOpen}
                closeModal={closeModal}
                title="Welcome"
            >
                <YouTube videoId={trailer.key}/>
            </Modal>
    </div>
  )
}

export default index