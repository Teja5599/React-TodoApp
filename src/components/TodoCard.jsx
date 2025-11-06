import React from 'react'

const TodoCard = (props) => {
    const { todo , handleDeleteTodo , todoIndex , handleCompletedTodo} = props

    // console.log(todos)
    console.log(todo)
    return (
        <div className='card todo-item'>
            <p>{todo.input}</p>
            <div className='todo-buttons'>
                <button disabled={todo.completed}
                    onClick={()=> handleCompletedTodo(todoIndex)}
                >
                    <h6>Done</h6>
                </button>
                <button onClick={()=>{
                    handleDeleteTodo(todoIndex)
                }}>
                    <h6>Delete</h6>
                </button>
            </div>
        </div>
    )
}

export default TodoCard