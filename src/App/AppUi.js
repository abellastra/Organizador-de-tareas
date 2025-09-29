import React from "react";
import { TodoItem } from "../TodoItem";
import { TodoSearch } from "../TodoSearch";
import { TodoList } from "../TodoList";
import { TodoCounter } from "../TodoCounter";
import { CreateTodoButton } from "../CreateTodoButton";
import { TodosError } from "../TodosError";
import { TodosLoading } from "../TodoLoading";
import { TodoContext } from "../TodoContext";
import { Modal } from "../Modal";
import { TodoForm } from "../TodoForm";
function AppUi() {

  let {
    loanding,
    error,
    searchedTodos,
    completeTodos,
    deleteTodos,
    openModal,
    

  }=React.useContext(TodoContext)
  return (
    <>
      <TodoCounter/>
      <TodoSearch/>
      
              <TodoList>
              {loanding && <TodosLoading />}
              {error && <TodosError />}
              {searchedTodos.map((todo) => (
                <TodoItem
                  key={todo.text}
                  text={todo.text}
                  completed={todo.completed}
                  onComplete={() => completeTodos(todo.text)}
                  onDelete={() => deleteTodos(todo.text)}
                />
              ))}
            </TodoList>
      <CreateTodoButton />
      {openModal && (
        <Modal><TodoForm/></Modal>
      )}
    </>
  );
}
export { AppUi };
