import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './Project6_AxiosCrud/Home'
import Create from './Project6_AxiosCrud/Create'
import Edit from './Project6_AxiosCrud/Edit'
import './Project6_AxiosCrud/Global.scss'


const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/create' element={<Create/>}/>
        <Route path='/edit/:id' element={<Edit/>}/>
        <Route path='*' element={<h1>404 Error</h1>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App