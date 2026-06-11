import React, { useEffect, useState } from 'react'

function FetchUser() {
    const[user,setUser]=useState([])
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(res=>res.json())
            .then(data=>setUser(data))
    },[])
  return (
    <div>FetchUser</div>
  )
}

export default FetchUser