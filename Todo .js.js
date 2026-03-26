import React from "react";
import "./Todo.css";
import { useState, useRef, useEffect } from "react";
import { AiOutlineCheck } from "react-icons/ai";
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";

function Todo() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editID,seteditID] = useState(0);

  const inputref = useRef("null");
  useEffect(() => {
    inputref.current.focus();
  });
const onDelete = (id) =>{
setTodos( todos.filter((to)=>to.id!==id))
}
const onComplete = (id) =>{
let complete = todos.map((list)=>{
  if(list.id===id){
    return({...list , status :!list.status})
  }
  return list
})
setTodos(complete)
}


  
const onEdit = (id) => {
  const edittodo = todos.find((to) => to.id === id);
  setTodo(edittodo.list);
  seteditID(id);
};

const handlesubmit = (e) => {
    e.preventDefault();
  };
  const addtodo = () => {
    if(todo !==""){
      setTodos([...todos, {list:todo , id: Date.now() , status : false}]);
    console.log(todos);
    setTodo("");
    }
  };
  const edittodo = todos.find((todo)=>todo.id)
  
  const updateTodo = () => {
  const updatedTodos = todos.map((to) =>
    to.id === editID ? { ...to, list: todo } : to
  );

  setTodos(updatedTodos);
  seteditID(0);
  setTodo("");
};

  return (
    <div className="container">
      <h1>TODO APP</h1>
      <form className="formgroup" onSubmit={handlesubmit}>
        <input
          type="text"
          value={todo}
          ref={inputref}
          placeholder="Enter your ToDo"
          className="form-control"
          onChange={(event) => setTodo(event.target.value)}
        />
        
        <button onClick={editID ? updateTodo : addtodo}>
  {editID ? "EDIT" : "SAVE"}
</button>
      </form>
      <div className="list">
        <ul>
          {todos.map((to) => (
            <li className="list-items">
              <div className={`list-items-list ${to.status ? "list-item" : ""}`}>
  {to.list}
</div>
              <span>
                <AiOutlineCheck
                  className="list-items-icon"
                  id="complete"
                  title="Complete"
                  onClick={()=>onComplete(to.id)}
                />
                <CiEdit className="list-items-icon" id="edit" title="Edit" onClick={()=>onEdit(to.id)} />
                <MdDelete
                  className="list-items-icon"
                  id="delete"
                  title="Delete"
                  onClick={()=>onDelete(to.id)

              }
                />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Todo;
