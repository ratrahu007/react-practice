import React, { useState } from 'react'

const Todo = () => {
    const [todos, setTodos]=useState([]);
    const [input, setInput]=useState("");

        const addTask=()=>{
            if(input!==""){
                setTodos([...todos,{id:Date.now(), task:input,}])
                setInput("");
            }
        };

    const deleteTask=(id)=>{
        const updatedTodos=todos.filter((todo)=>todo.id!==id);
        setTodos(updatedTodos);

        
};
  return (
    <>
    <div>Todo</div>
    <input
    type ="text"
    value={input}
    onChange={(e)=>setInput(e.target.value)}
    placeholder="Enter a task"
    />
    <button onClick={addTask}>Le re Lund ke kr add</button>
    {todos.length===0 ? (<p>No tasks available</p>
    ):(
        <ul>
            {todos.map((todo)=>(
                <li key={todo.id}>       
                    {todo.task}
                    <button onClick={()=>deleteTask(todo.id)}>Delete</button>
                </li>
            ))}
        </ul>
    )}
           
    </>
  )

}
export default Todo