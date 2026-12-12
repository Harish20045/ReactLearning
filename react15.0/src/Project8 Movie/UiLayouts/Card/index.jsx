import React from 'react'
import './index.scss'

export const Card = ({children}) => {
  return (
    <div className='Card'>{children}</div>
  )
}


export const CardTtile = ({title}) => {
  return (
    <div className='Card-title'>{title}</div>
  )
}

export const CardDescription = ({description}) => {
  return (
    <div className='Card-description'>{description}</div>
  )
}

export const CardReleaseDate = ({releaseDate}) => {
  return (
    <div className='Card-releaseDate'>{releaseDate}</div>
  )
}

export const CardImage = ({src}) => {
  return (
     <img src={src}/>
  )
}