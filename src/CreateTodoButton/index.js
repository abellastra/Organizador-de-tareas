import React from 'react'
import './CreateTodoButton.css'
import { TodoContext } from '../TodoContext'
function CreateTodoButton(){
    let{ openModal,
        setOpenModal}=React.useContext(TodoContext)
    return (
        <button className='btn' onClick={()=>{
          setOpenModal(!openModal)
        }}>+</button>
    )
}
export {CreateTodoButton}