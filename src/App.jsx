
import { useState } from 'react'
import './App.css'

function App() {

  const [count, setCount] = useState(0)

  return (
    <div>
      <h1 className="text-5xl text-white font-bold bg-fuchsia-800 p-16 m-4">HAi</h1>
      <p>
        {
          count
        }
      </p>
      <h2 onClick={() => setCount(count + 1)}>Increase Count</h2>
    </div>
  )
}

export default App
