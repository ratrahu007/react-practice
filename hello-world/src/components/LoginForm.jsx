import React from 'react'
import { useState } from 'react'

const LoginForm = () => {
  const [email, setEmail] =useState("");
  const [password, setPassword] =useState("");

  function handleSubmit(e){
    e.preventDefault();

    console.log("Form Submitted",{email,password})

  }
  return (
    <>
    <div>LoginForm</div>
    <form onSubmit={handleSubmit}>

        <input
        type ="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        />
        <br/>
        <input
        type ="password"
        placeholder="Enter your password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        />
        <br/>
        <button type="submit">Login</button>
    </form>

    </>
    

  )
}

export default LoginForm