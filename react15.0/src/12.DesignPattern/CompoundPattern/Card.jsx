import './Card.scss'

export const Card = ({children}) => {
  return (
    <div className="Card">{children}</div>
  )
}

export const CardImage = ({src}) => {
  return (
    <img className="card_img" src={src}/>
  )
}

export const CardTitle = ({title}) => {
  return (
    <div className="Card_title">{title}</div>
  )
}


export const CardRating = ({rating}) => {
  return (
    <div className="Card_rating">{rating}</div>
  )
}

export const CardDescription = ({description}) => {
  return (
    <div className="Card_Description">{description}</div>
  )
}
