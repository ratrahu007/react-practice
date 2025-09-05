import React from 'react'

const TodoItem = ({todo,deleteTodo,toggleTodo}) => {

  return (
    <li
    style={{
        textDecoration: todo.completed ? "line-through" : "none",
        cursor: "pointer",
        marginBottom: "10px"
    }}
    >
        <input
        type="checkbox"
        checked={todo.completed}
        onChange={()=>toggleTodo(todo.id)}  
        />
        {todo.text}
        <button 
        onClick={()=>deleteTodo(todo.id)}
        style={{marginLeft:"10px"}}
        >
            Delete
        </button>
    </li>
  )
}

export default TodoItem