import React from 'react'

const Child = ({name,age,details,subjects}) => {
  return (
    <div>
        <h1>Student Deatils</h1>
        <h2>Name :{name}</h2>
        <h3>Age :{age}</h3>
        <p>Deatils : {details.bio}</p>
        <p>Subject : {subjects[0]}</p>
    </div>
  )
}

export default Child