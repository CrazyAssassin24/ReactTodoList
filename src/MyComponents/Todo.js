import React from 'react'

function Todo(props) {
  return (
    <div className="" >
      <h4>{props.todo.title}</h4>
      <p>{props.todo.desc}</p>
      <button className="btn btn-danger" onClick={() => props.onDelete(props.todo)}>Delete</button>
    </div>
  )
}

export default Todo

