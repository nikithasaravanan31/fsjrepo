import React from 'react'
import honda_files from '../assets/honda_files.jpg'

function Car() {
    const car={
        name:"HONDO",
        color:"white",
        model:"vintage model",
        pic:honda_files
    }

  return (
    <div>
        <p>name:{car.name}</p>
         <p>color:{car.color}</p>
          <p>model:{car.model}</p>
          <img src={car.pic} height="70px" width="60px"/>
    </div>
  )
}

export default Car