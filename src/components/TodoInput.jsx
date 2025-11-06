import React from 'react'
import { useState } from 'react'
const TodoInput = (props) => {
    const[inputValue , setInputValue] = useState('')
    const{handleAddTodo} = props
  return (
    <div className='input-container'>
        <input value={inputValue} onChange={(e)=> setInputValue(e.target.value)} type="text" placeholder='Add Task' />
        <button className='' onClick={()=>{
            if(!inputValue) {return}
            handleAddTodo(inputValue)
            setInputValue('')
        }}>
            <i className="fa-solid fa-plus"></i>
        </button>
    </div>
  )
}

export default TodoInput