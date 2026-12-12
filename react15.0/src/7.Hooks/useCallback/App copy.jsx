import React, { createContext, useState } from 'react'
import ChildC from './ChildC'
import './App.css'

export const ThemeContext = createContext()
const App = () => {

  const[theme,setTheme] = useState("light")

  function handleTheme(){
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <div className={theme}>
      <ThemeContext.Provider value={{theme,handleTheme}}>
        <ChildC/>
      </ThemeContext.Provider>
    </div>
  )
}



export default App