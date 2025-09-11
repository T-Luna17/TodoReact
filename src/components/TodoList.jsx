import React from "react";
import TaskItem from "./TodoItem";
function TodoList({ tareas, onToggle, onDelete, onEdit }) {
  return (
    <div>
      {tareas.map((tarea) => (
        <TaskItem
          key={tarea.id}
          tarea={tarea}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}

export default TodoList;



