import React from 'react'

const Child =({name, email, mobile , mark , dep , isActive })=> {
  return (
    <div>
        <h1>NAME : {name}</h1>
        <p> Email : {email}</p>
        <p> Mobile  : {mobile }</p>
        <h2> Department </h2>
        <p> Programming Language : {dep.PL}</p>
        <p> Stack : {dep.Stack}</p>
        {mark.map((m,i) => 
        <p key={i}> Mark : {m}</p>)}
        <p> Is Active : {isActive ? "Yes" : "No"}</p>
    </div>
  )
}

export default Child