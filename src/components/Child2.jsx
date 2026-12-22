import { useDispatch, useSelector } from 'react-redux'
import { useRef } from 'react'
import { decrement } from '../store/actions/count'

function Child2() {
  const dispatch = useDispatch()
  const count = useSelector(store => store.countReducer.count)

  const numberRef = useRef()

  return (
    <div style={{ border: '1px solid black', padding: '10px', width: '100%' }}>
      <h1>Child2</h1>
      <h2>Count: {count}</h2>
      <input type="text" placeholder="Enter a number" ref={numberRef} />
      <button 
        onClick={() => dispatch(decrement(Number(numberRef.current.value)))}
      >Decrement</button>
    </div>
  )
}

export default Child2