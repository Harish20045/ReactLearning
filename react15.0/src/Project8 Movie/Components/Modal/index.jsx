import React from 'react'
import './index.scss'

const Modal = ({ isOpen, closeModal, title, children }) => {

    if (!isOpen) return null

    return (
        <div className='modal-overlay' onClick={closeModal}>

            <div className='modal-content'
                onClick={(e) => e.stopPropagation()}>

                <div className='modal-header'>
                    <h2>{title}</h2>

                    <button onClick={closeModal}>X</button>
                </div>

                <div className='modal-body'>
                    {children}
                </div>

                <div className='modal-footer'>
                    <button onClick={closeModal}>Close</button>
                </div>

            </div>

        </div>
    )
}

export default Modal