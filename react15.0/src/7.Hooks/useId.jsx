import React, { useId } from 'react'

const App = () => {
  const id1 = useId()
  return (
    <div>
      <h1 id={id1}>Hello</h1>
    </div>
  )
}

export default App