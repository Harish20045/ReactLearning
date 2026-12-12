import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './Project7_FirebaseAuth/Home'
import SignUp from './Project7_FirebaseAuth/SignUp'
import Login from './Project7_FirebaseAuth/Login'
import PrivateRoute from './Project7_FirebaseAuth/PrivateRoute'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<SignUp/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/home' element={
          <PrivateRoute>
            <Home/>
          </PrivateRoute>
        }/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App