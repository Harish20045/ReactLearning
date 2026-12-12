import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './11.Router/Home'
import About from './11.Router/About'
import Navbar from './11.Router/Navbar'
import Err from './11.Router/Err'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path='/' element={<Home/>}/>
           <Route path='/about' element={<About/>}/>
           <Route path='*' element={<Err/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App