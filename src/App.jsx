import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1 class="text-3xl font-bold underline">
      Hello world!
    </h1>
      <section id="center">
       
        <div>
          <h1>Get started</h1>
          <p class='text-3xl font-bold underline'>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

     

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
