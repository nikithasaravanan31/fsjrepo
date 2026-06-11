import React from 'react'
function calrad(radius){
    return 3.14*radius*radius
}

function Circle() {
  return (
    <div>
        <h1>area is:{calrad(4)}</h1>
        <h2>This is the circle</h2>
    </div>
  )
}

export default Circle