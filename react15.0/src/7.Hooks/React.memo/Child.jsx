import React from 'react'

const Child = () => {

    console.log("Child component")

  return (
    <div>Child</div>
  )
}

export default React.memo(Child)