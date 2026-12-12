
import React, { useLayoutEffect, useState, useRef,useEffect } from 'react'

const App = () => {

  const [text, setText] = useState("Namaskara")
  const boxRef = useRef(null)

  useEffect(() => {
    if (boxRef.current) {
      setText("Hello can u see me")
    }
  }, [])

  return (
    <div>
      <div ref={boxRef}>
        {text}
      </div>
    </div>
  )
}

export default App
