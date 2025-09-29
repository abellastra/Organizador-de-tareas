
import React from "react";
import {TodoIcons} from "./todoIcons";
function DeleteIcon({onDelete}){
return(
    <TodoIcons
    type='delete'
    color=''
    onClick = {onDelete} />
)
}

export{DeleteIcon}