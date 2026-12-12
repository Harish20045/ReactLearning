import React,{Suspense,lazy} from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'



const App = () => {

  const Home =  lazy(()=>import('./15.Lazy and Suspense/Home'))
  const About = lazy(()=>import('./15.Lazy and Suspense/About'))

  return (
    <div>
      <BrowserRouter>
         <Routes>
           <Route path='/' element={
            <Suspense fallback={<h1>Loading....</h1>}>
              <Home/>
            </Suspense>}/>
           <Route path='/about' element={
            <Suspense fallback={<h1>Loading....</h1>}>
              <About/>
            </Suspense>
           }/>
         </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App