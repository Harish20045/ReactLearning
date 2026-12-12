import React, { useState } from 'react'
import withCounter from './withCounter'

const Child = ({count,handleAdd}) => {


  return (
    <div>
      <h1>{count} Child Component</h1>
      <button onClick={handleAdd}>+</button>
    </div>
  )
}

export default withCounter(Child)