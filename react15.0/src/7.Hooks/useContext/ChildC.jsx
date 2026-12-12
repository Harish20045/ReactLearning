import React, { useContext } from 'react'
import { ThemeContext } from './App'

const ChildC = () => {

    const {theme,handleTheme} = useContext(ThemeContext)

  return (
    <div>
        <h1>Use Functionality Dark and Light Mode</h1>
        <button onClick={handleTheme}>{theme}</button>
    </div>
  )
}

export default ChildC