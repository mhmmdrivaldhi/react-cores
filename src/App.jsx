import { useState } from 'react'
import './App.css'
import Component from './components/Comp'
import Counter from './components/counter'
import FetchData from './components/FetchData'
import UserGreeting from './components/UserGreeting'
import Timer from './components/Timer'

function App() {
  const [count, setCount] = useState(0)
  const [showTimer, setShowTimer] = useState(true)

  return (
    <>
      <div>
        <h1>React Cores with Props</h1>
        <Component 
          intro={{
            name: 'Rivaldhi',
            materi: 'Props'
          }}
        />

        <hr />

        <h1>React Hooks with useState</h1>
        <Counter/>

        <hr />

        <h1>React Hooks with useEffect</h1>
        <FetchData />
        <UserGreeting />

        <hr />

        <h1>React Hooks with useEffect - Timer Did Mount</h1>
          {showTimer && (<>
            <Timer />
          </>)}
        <button onClick={() => setShowTimer(!showTimer)}>
          {showTimer ? 'Hide' : 'Show'} Timer
        </button>
      </div>
    </>
  )
}

export default App
