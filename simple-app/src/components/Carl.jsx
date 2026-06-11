import React from 'react'
import cars from './cars'
function Carl() {
  return (
    <div>
        <h1>CAR DETAILS</h1>
        <div className='conatiner'>
           { cars.map((car,index)=>(
                <article key={index}>
                    <img src={car.url} height="40px" width="100px"/>
                </article>
            ))}
        </div>
    </div>
  )
}

export default Carl