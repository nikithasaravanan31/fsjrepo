import React, { useState } from 'react'

function Count() {
     const[size,setSize]=useState(16)
  return (
    <div>
     <p style={{fontSize:`${size}px`}}>WELCOME TO NIKITHA</p>
     <button onClick={()=>setSize(size+2)}>click here!!</button>

    </div>
  )
}

export default Count