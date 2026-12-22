import './App.css'
import Child1 from './components/Child1'
import Child2 from './components/Child2'
import User from './components/User'
import Products from './components/Products'
import { useSelector } from 'react-redux'

function App() {
  const count = useSelector(store => store.countReducer.count)

  return (
    <div style={{ border: '1px solid black', padding: '10px' }}>
      <h1>App</h1>
      <p style={{ fontSize: '5em' }}>Count: {count}</p>
      <div style={{ display: 'flex', gap: '10px' }}>
        <Child1 />
        <Child2 />
      </div>
      <User />
      <Products />
    </div>
  )
}

export default App