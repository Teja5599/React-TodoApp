import React from 'react'

const Header = (props) => {
    const{todos} = props
    const todoLength = todos.length
    const istodoPlural = todoLength !== 1
  return (
    <header className='text-gradient'>
        <h1>You have {todoLength} open {istodoPlural ? "tasks" : "task"}</h1>
    </header>
  )
}

export default Header