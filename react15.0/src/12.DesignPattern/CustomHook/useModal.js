import React,{useState} from 'react'

const useModal = () => {
     const[isOpen,setIsOpen] = useState(false)
    
      function handleOpen(){
        setIsOpen(true)
      }
    
      function handleClose(){
        setIsOpen(false)
      }
    
  return {isOpen,handleClose,handleOpen}
}

export default useModal