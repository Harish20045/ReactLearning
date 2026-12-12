import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {

  const navigate = useNavigate()

  function handleLogout(){
    localStorage.clear()
    navigate("/")
  }

  return (
    <div>Home
      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Home