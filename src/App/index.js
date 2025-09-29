import React from "react";
import { AppUi } from "./AppUi";
import { TodoProvider } from "../TodoContext";
  // const defaultTodos=[
  //   {text:"cortar pasto",completed:true},
  //   {text:"coinar ",completed:true},
  //   {text:"tomar agua",completed:false},
  //   {text:"regar plantas",completed:false},
  //   {text:"hace comida ",completed:false},
  //   {text:"asuiodhuhfia",completed:true},
  //   {text:"auydcgaygs",completed:false},
  //   {text:"HOLAs",completed:false},
  // ]
  // localStorage.setItem("TODOS_V1",JSON.stringify(defaultTodos))
function App() {
  
  return (
<TodoProvider>
<AppUi/>
</TodoProvider>
  );
}

export default App;
