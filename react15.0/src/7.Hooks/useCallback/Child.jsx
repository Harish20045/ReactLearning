import React from 'react'

const Child = ({darktheme}) => {

    console.log("Child component")

  return (
    <div>Child</div>
  )
}

export default React.memo(Child)