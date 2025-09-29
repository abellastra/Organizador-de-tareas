import React from "react";
import { useLocalStorage } from "./useLocalStorage";

const TodoContext = React.createContext();
function TodoProvider({children}){
    const {
        item: todos,
        saveItem: saveTodos,
        loanding,
        error,
      } = useLocalStorage("TODOS_V1", []);
    
      const [searchValue, setSearchValue] = React.useState("");
      const [openModal, setOpenModal] = React.useState(true);
    
      const completed = todos.filter((todo) => !!todo.completed).length;

      const totalTask = todos.length;
      const searchedTodos = todos.filter((todo) => {
        return todo.text.toLowerCase().includes(searchValue.toLowerCase());
      });
      
      const addTodo=(text)=>{
        const newTodos = [...todos];
        newTodos.push({
          text,
          completed:false});
        saveTodos(newTodos)
      }

      const completeTodos = (text) => {
        const newTodos = [...todos];
        const todoIndex = newTodos.findIndex((todo) => todo.text === text);
        newTodos[todoIndex].completed= !newTodos[todoIndex].completed;
        saveTodos(newTodos);
      };
      const deleteTodos = (text) => {
        const newTodos = [...todos];
          const todoIndex = newTodos.findIndex((todo) => todo.text === text);
        newTodos.splice(todoIndex, 1);
        saveTodos(newTodos);
      };
    return(
        <TodoContext.Provider value={{  
            completed,
            totalTask,
            searchValue,
            setSearchValue,
            loanding,
            error,
            searchedTodos,
            openModal,
           setOpenModal,
            completeTodos,
            deleteTodos,
            addTodo
            }}>
            {children}
        </TodoContext.Provider>
    );  
}
export {TodoContext,TodoProvider}