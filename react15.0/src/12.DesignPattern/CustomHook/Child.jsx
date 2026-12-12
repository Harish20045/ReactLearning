import React  from 'react'
import useModal from './useModal'

const Child = () => {
 
     const {isOpen,handleClose,handleOpen} = useModal()
  return (
    <div>
      <button onClick={handleOpen}>Open</button>
      {
        isOpen && (
          <div>
            <h1>Can u see me now</h1>
            <button onClick={handleClose}>X</button>
          </div>
        )
      }
    </div>
  )
}

export default Child