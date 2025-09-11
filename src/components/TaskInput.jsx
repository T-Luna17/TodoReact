import { useState } from "react";
import { addTask } from "../services/services";

function TaskInput({ onAdd }) {
  const [texto, setTexto] = useState("");
  const [prioridad, setPrioridad] = useState("media");

  const manejarAgregar = async() => {
    const infoUsuario = JSON.parse(localStorage.getItem("usuario"));
    if (!texto) return; // no agregar si está vacío
    onAdd(texto, prioridad);
    await addTask({texto, prioridad, fecha: new Date().toLocaleDateString(), completada: false}, infoUsuario.id);
    setTexto(""); // limpiar input
    setPrioridad("media"); // resetear prioridad
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Nueva tarea..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <select value={prioridad} onChange={(e) => setPrioridad(e.target.value)}>
        <option value="baja">Baja</option>
        <option value="media">Media</option>
        <option value="alta">Alta</option>
      </select>
      <button onClick={manejarAgregar}>Agregar</button>
    </div>
  );
}

export default TaskInput;

