import React from "react";
import { MdDeleteForever } from "react-icons/md";
import { GiConfirmed } from "react-icons/gi";

const icontype ={
    'delete':(color)=><MdDeleteForever className="icon-check" fill={color}/>,
    'check':(color)=><GiConfirmed className="icon-check" fill={color}/>
}
function TodoIcons({type, color,onClick}){
    return(
       <span 
       className={`icon ${type}`}
       onClick={onClick}>
        {icontype[type](color)}
        </span>
    )
}
export {TodoIcons}