import React from 'react'
import Child from './Child'
const Parent = () => {
  return (
    <div>
        <Child name="suganth"
        email = "Suganth@gmail.com"
        mobile = {9788815557}
        mark = {[99,44,55,77,88]}
        dep = {{
            PL : "JavaScript",
            Stack : "MERN"
        }}
        isActive = {true}
        />
        <Child name="Aruj" 
        email="Aruj@example.com"
        mobile = {1234567890}
        mark = {[99,98,95,85,96]}
        dep = {{
            PL : "JavaScript",
            Stack : "MERN"
        }}
        isActive = {false}
        />
    </div>
  )
}

export default Parent