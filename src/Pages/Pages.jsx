import React, { useState } from 'react'

function Pages() {

    const [Task , setTask] = useState("")
    const [Tasks , setTasks] = useState([])

    function addingtask(){
        setTasks([...Tasks,Task]);
        setTask("")  
    }

  return (
    <div>


        <input type="text" placeholder='username' onChange={(e) => setTask(e.target.value)}/>
        <button  onClick = {addingtask}>Add task</button>
        <ul>
    {Tasks.map((item, index) => (
    <li key={index}>{item}</li>
    ))}
    </ul>
    </div>
  )
}

export default Pages