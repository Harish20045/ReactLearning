import React  from 'react'
import withCounter from './12.DesignPattern/HigherOrderComponent/withCounter'
import Child from './12.DesignPattern/HigherOrderComponent/Child'

const App = ({count,handleAdd}) => {
 
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={handleAdd}>+</button>
      <Child/>
    </div>
  )
}

export default withCounter(App)