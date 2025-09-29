import React from "react";
import {TodoIcons} from "./todoIcons";

function CompletedIcon({completed, onComplete}){
return(
    <TodoIcons
type='check'
color={completed ? ' rgb(4, 255, 4)': 'black'}
onClick={onComplete}
/> 
)
}

export{CompletedIcon}