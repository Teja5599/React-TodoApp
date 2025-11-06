import React from 'react'
import TodoCard from './TodoCard'

const TodoList = (props) => {
    const {todos , selectedTab , handleDeleteTodo , handleCompletedTodo} = props
    // console.log(todos)
    
    const filteredTodoList = selectedTab==='All' ? todos : 
                            selectedTab === 'Completed' ? todos.filter((val) => val.completed):
                            todos.filter((val) => !val.completed)
  return (
    <>
        {
            filteredTodoList.map((todo , todoIndex) => {
                return(
                    <TodoCard key={todoIndex}
                        todoIndex = {todos.findIndex(val => val.input == todo.input)}
                        {...props}
                        todo = {todo}
                    />
                )   
            })
        }
    </>
  )
}

export default TodoList