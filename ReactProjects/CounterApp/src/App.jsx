import React from 'react'
import bgImage from "./assets/images.jpg"
import Counter from './Components/Counter/Counter.jsx'
import './App.css'

function App() {

  return (
    <>
     <div className ="app-background"
     style={{ backgroundImage: `url(${bgImage})` }} >
      <Counter/>
     </div>
    </>
  )
}

export default App
