import { useState } from 'react'
import './App.css'
import Todos from './componenets/Todos'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1>yoo learning redux tool kit</h1> 
      <Todos/>
    </>
  )
}

export default App