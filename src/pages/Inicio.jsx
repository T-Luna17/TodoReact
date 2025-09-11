import React, { useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import TaskInput from "../components/TaskInput";
import TodoList from "../components/TodoList";
import { getTasks, addTask, deleteTask, toggleTask, editTask } from "../services/services";

function Inicio() {
  const [tareas, setTareas] = useState([]);
  const [error, setError] = useState(null);
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  // Cargar tareas al iniciar la página
  useEffect(() => {
    const fetchTasks = async () => {
      if (!usuario) return;
      try {
        const data = await getTasks(usuario.id);
        setTareas(data);
      } catch (err) {
        console.error("Error al obtener las tareas:", err);
        setError("No se pudieron cargar las tareas");
      }
    };

    fetchTasks();
  }, [usuario]);

  // Agregar tarea
  const handleAdd = async (texto, prioridad) => {
    if (!usuario) return;
    try {
      const nuevaTarea = {
        texto,
        prioridad,
        fecha: new Date().toLocaleDateString(),
        completada: false,
      };
      const saved = await addTask(nuevaTarea, usuario.id);
      setTareas([...tareas, saved]);
    } catch (err) {
      console.error("Error al agregar tarea:", err);
      setError("No se pudo agregar la tarea");
    }
  };

  // Eliminar tarea
  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTareas(tareas.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Error al eliminar tarea:", err);
      setError("No se pudo eliminar la tarea");
    }
  };

  // Marcar como completada
  const handleToggle = async (id) => {
    try {
      const tarea = tareas.find((t) => t.id === id);
      const updated = await toggleTask(id, tarea.completada);
      setTareas(tareas.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      console.error("Error al actualizar tarea:", err);
      setError("No se pudo actualizar la tarea");
    }
  };

  // Editar tarea
  const handleEdit = async (id, newText) => {
    try {
      const updated = await editTask(id, newText);
      setTareas(tareas.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      console.error("Error al editar tarea:", err);
      setError("No se pudo editar la tarea");
    }
  };

  return (
    <div className="contenedor">
      <NavBar />
      {usuario && <h2>👋 Bienvenido, {usuario.nombre}</h2>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <TaskInput onAdd={handleAdd} />
      <TodoList
        tareas={tareas}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    </div>
  );
}

export default Inicio;


