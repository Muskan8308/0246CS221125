import { useState } from 'react'
import './App.css'
import ShortendURL from './components/ShortendURL'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ShortendURL/>
    </>
  )
}

export default App
