import { useDispatch, useSelector } from 'react-redux'

function Child1() {
  const dispatch = useDispatch()
  const count = useSelector(store => store.countReducer.count)

  return (
    <div style={{ border: '1px solid black', padding: '10px', width: '100%' }}>
      <h1>Child1</h1>
      <h2>Count: {count}</h2>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>Increment</button>
    </div>
  )
}

export default Child1