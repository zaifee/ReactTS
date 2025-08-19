import React from 'react'

// type UserShape = {
//     name: string, 
//     age: number, 
//     isStudent: boolean

// }

interface UserShape {
    name: string, 
    age: number, 
    isStudent: boolean

}

const User = ({name, age, isStudent} : UserShape) => {
  return (
    <div>
        <h1>{name}</h1>
        <h2>{age}</h2>
        <h3>{isStudent}</h3>
    </div>
  )
}

export default User