import React from 'react'
import { socket } from "./socket.js"
import { useEffect } from 'react'
import { useState } from 'react'


const App = () => {
console.log("rendering...");

  const [value, setValue] = useState("")

  
    const handleClick = () => {
      // console.log(value)
      socket.emit("client", value)
      setValue("")
    }

  useEffect(() => {


    function connect() {
      console.log("connected", socket.id)
    }

    socket.on("connect", connect)
    

    socket.on("backend", (msg) => console.log(msg))
    
    return () => {
      socket.off("connect", connect)
    }


  }, [])



  return (
    <div>
      <input 
      type="text" 
      placeholder='type...'
      onChange={(e) => setValue(e.target.value)}
      />
      <button onClick={handleClick}>send</button>
    </div>
  )
}

export default App