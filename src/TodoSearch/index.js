import React from 'react'
import './TodoSearch.css'
import { TodoContext } from '../TodoContext';
function TodoSearch(){
    
  let {   searchValue,
    setSearchValue } = React.useContext(TodoContext);
  
    return(
 <div>
 <input placeholder="corta pastp" className='buscador'
 value={searchValue}
  onChange={(event)=>{
   setSearchValue(event.target.value)
 }}>
 </input>
    </div>
    )
}

export{TodoSearch}