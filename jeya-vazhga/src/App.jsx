import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Jeya from './Jeya'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

    <h1>This is my first REACT APP</h1>


     <Jeya />
    </>
  )
}

export default App
