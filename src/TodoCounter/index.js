import "./TodoCounter.css";

import React, { useEffect } from "react";
import confetti from "canvas-confetti";
import { TodoContext } from "../TodoContext";
function TodoCounter() {
  let{completed, totalTask}= React.useContext(TodoContext);

  useEffect(() => {
    if (totalTask > 0 && totalTask === completed) {
      confetti(
        {
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
        },
        [totalTask, completed]
      );
    }
  }, [totalTask, completed]);
  return (
    <>
      {totalTask === 0 ? (
        <h1>escribe una tarea</h1>
      ) : totalTask === completed ? (
        <h1>has completad todos</h1>
      ) : (
        <h1>
          has completado {completed} de {totalTask} todos
        </h1>
      )}
    </>
  );
}

export { TodoCounter };
