import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import {socket} from "./socket.js"




const App = () => {

  const [inputValue, setInputValue] = useState("")


  const handleSubmit = (e) => {
    e.preventDefault()
    socket.emit("from client", inputValue)  
  }
  
  
useEffect(() => {

    socket.emit("from client", "hello backend");

    socket.on("backend", (message) => {
      console.log(message)
    })



    return () => {
        socket.off("backend", handleMessage);
    };

}, []);
  return (
    <div>
      <h1>Socket.IO Learning</h1>
      <form
        onSubmit={(e) => handleSubmit(e)}
      >
        <input
          type="text"
          placeholder='type...'
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type='submit'>send</button>
      </form>
    </div>
  )
}

export default App