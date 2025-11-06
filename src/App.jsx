import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import Tabs from './components/Tabs'
import TodoList from './components/TodoList'
import TodoInput from './components/TodoInput'

const App = () => {
  const [selectedTab , setSelectedTab] = useState('Open')
  
  const [todos ,setTodos] = useState([])

  const handleAddTodo = (newTodo)=>{
    const newTodoList  = [...todos , {input : newTodo , completed : false}]
    setTodos(newTodoList)
    handleSaveData(newTodoList)
  }

  const handleCompletedTodo = (index)=>{
    let newTodoList = [...todos]
    let completedTodo = todos[index]
    completedTodo['completed'] = true
    newTodoList[index] = completedTodo
    setTodos(newTodoList)
    handleSaveData(newTodoList)
  }
  
  const handleDeleteTodo = (index)=>{
    let newTodoList = todos.filter((val , valIndex) => (valIndex !== index))
    setTodos(newTodoList)
    handleSaveData(newTodoList)
  }

  const handleSaveData = (currData)=>{
    localStorage.setItem('todo-app' , JSON.stringify({todos : currData}))
  }
  useEffect(()=>{
    if(!localStorage || !localStorage.getItem('todo-app')) return
    let db = JSON.parse(localStorage.getItem('todo-app'))
    setTodos(db.todos)
  } ,[])
  return (
    <>
      <Header todos = {todos}/>
      <Tabs selectedTab = {selectedTab} setSelectedTab = {setSelectedTab} todos = {todos}/>
      <TodoList handleCompletedTodo={handleCompletedTodo} handleDeleteTodo = {handleDeleteTodo} todos = {todos} selectedTab = {selectedTab}/>
      <TodoInput handleAddTodo = {handleAddTodo} />
    </>
  )
}

export default App