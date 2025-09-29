import React from "react";
import'./TodoForm.css'
import { TodoContext } from "../TodoContext";
function TodoForm(){

 const {setOpenModal,addTodo}=React.useContext(TodoContext)

 const [newTextAreaValue, setNewTextAreaValue]= React.useState("")

 const onSubmit=(event)=>{
    event.preventDefault();
    if(newTextAreaValue .length>0){
        addTodo(newTextAreaValue);
        setOpenModal(false);
    }
 }
 const onCancel=()=>{
    setOpenModal(false);
 }
 const onChange=(event)=>{
    setNewTextAreaValue(event.target.value);
 }

    return(
<form onSubmit={onSubmit}> 
   <label>
    <textarea 
    className="textArea" 
    placeholder="Escribe una nueva tarea "
    value={newTextAreaValue}
    onChange={onChange}
    ></textarea>
    <div className="divButton"> 
    <button className="button buttonCancel" onClick={onCancel}>Cancelar </button>
     <button className="button buttonAdd">Añadir</button>
    </div>
   </label>
</form>
    )
}
export{TodoForm}