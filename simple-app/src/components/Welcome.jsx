import React from 'react'
function Welcome({name,empid,dept}) {
  return (
     <div>
        <h1><b>Good morning ! </b></h1> 
        <h1><b>Welcome To your </b></h1>
        <h1><b>Wipro Dashboard.</b></h1>
        <div style={{border:"2px solid black", padding:"10px"}}>
          <h2><b>Employee Profile</b></h2>
          Name:{name}<br></br>
          Employee Id:{empid}<br></br>
          Department:{dept}
        </div>
        <br></br>
        <div style={{border:"2px solid black", padding:"10px",textAlign:"left"}}>
          <h1><b>Current Projects</b></h1>
          <ul>
            <li>Avanced Threat Protection(wipro Security Operations)</li>
            <li>legacy Mainframe Optimiziation(Financial Services Client)</li>
            <li>AI/ML for predictive Maintenance (Industrial client)</li>
            <li>data privacy compliance Adult</li>
            </ul>
        </div>
           <br></br>
        <div style={{border:"2px solid black", padding:"10px",textAlign:"left"}}>
          <h1><b>Team Notices</b></h1>
          <p style={{color:"red"}}>⚠️ Product Strategy Call @11:30 AM!</p>
          </div>
          <p>Contact:james.wipro@wipro.com|+91-XXXXXXXXXXX<br></br>
          WIPRO TECHNOLOGY |Wipro Ltd.Global Operation</p>
    </div>
  )
}
export default Welcome
