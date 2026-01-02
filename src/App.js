import './App.css';
import Header from "./MyComponents/Header"
import Footer from "./MyComponents/Footer"
import Todos from "./MyComponents/Todos"
import Form from "./MyComponents/Form"
import React,{useState} from 'react'

function App() {
  let submit = (title, desc)=>{
    let tempTodos = [...todos];
    let todo = {sno: todos.length+1, title: title, desc: desc}
    tempTodos.push(todo);
    setTodos(tempTodos);
  }
  let onDelete = (todo) =>{
    let idx = todos.indexOf(todo);
    let tempTodo = [...todos];
    if(idx!==-1){
      tempTodo.splice(idx,1)
    }
    
    setTodos(tempTodo)
    console.log(tempTodo)
  }
  const [todos, setTodos] = useState([

  ])
  return (
    <>
      <Header title="MyTodosList" search = {true}/>
      <Form addTodo = {submit}/>
      <Todos todos = {todos} onDelete = {onDelete}/>
      <Footer />
    </>
  );
}

export default App;
