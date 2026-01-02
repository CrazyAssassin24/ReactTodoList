import React from 'react'
import Todo from "./Todo"

function Todos(props) {
  return (
<div className="container">
  <h3 className="my-3">Todos list</h3>

  <div className="row">
    {props.todos.length === 0
      ? "No todos to display"
      : props.todos.map((todo) => (
          <div className="col-md-4" key={todo.id}>
            <Todo todo={todo} onDelete={props.onDelete} />
          </div>
        ))}
  </div>
</div>

  )
}

export default Todos
