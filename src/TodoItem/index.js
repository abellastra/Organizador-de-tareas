
import { CompletedIcon } from './completedIcon'
import { DeleteIcon } from './deleteIcon'
 import './TodoItem.css'

 function TodoItem(props){
 
    return (
      <li>
        <CompletedIcon
           completed = {props.completed}
           onComplete={props.onComplete}
        />
      
        <p className={`${props.completed && 'tachado'}`}>{props.text}</p>
        <DeleteIcon
         onDelete={props.onDelete}/>
      </li>
    )
  }
  export {TodoItem}