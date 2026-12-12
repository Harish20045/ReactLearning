import React,{useReducer} from 'react'

const App = () => {

  const initialState = 5

  function reducer(state, action) {
  switch (action) {
    case "add":
      return state + 1

    case "sub":
      return state - 1

    default:
      return state
  }
}

  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
      <h1>{state}</h1>
      <button onClick={()=>dispatch("add")}>Add</button>
      <button onClick={()=>dispatch("sub")}>Sub</button>
    </div>
  )
}

export default App