import React from 'react'
import { useState } from 'react'
const TodoForm = ({addTodo}) => {
    const [input ,setInput]=useState("");

    const handleSubmit  = (e)=>{
        e.preventDefault();

        if(input.trim() === "") return

        addTodo(input)
        setInput("")
    }
  return (
    <>
    <form onSubmit={handleSubmit} style={{marginBottom:"20px"}}>
        <input 
        type="text"
        value={input}
        onChange={(e)=>setInput(e.target.value)}
        placeholder='Enter a new task'
        />

        <button type='submit'>Add</button>
    </form>
    </>
  )
}

export default TodoForm