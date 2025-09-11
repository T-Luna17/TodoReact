import React, { useState } from "react";

function TodoItem({ tarea, onToggle, onDelete, onEdit }) {
  const [editando, setEditando] = useState(false);
  const [nuevoTexto, setNuevoTexto] = useState(tarea.texto);

  const guardarEdicion = () => {
    onEdit(tarea.id, nuevoTexto);
    setEditando(false);
  };

  return (
    <div className="todo-item">
      <input
        type="checkbox"
        checked={tarea.completada}
        onChange={() => onToggle(tarea.id)}
        className="con-checkbox"
      />

      {editando ? (
        <>
          <input
            type="text"
            value={nuevoTexto}
            onChange={(e) => setNuevoTexto(e.target.value)}
            className="input-editar"
          />
          <button className="btn-guardar" onClick={guardarEdicion}>
            Guardar
          </button>
        </>
      ) : (
        <>
          <span className={tarea.completada ? "completada" : ""}>{tarea.texto}</span>
          <span className="fecha">{tarea.fecha}</span>
          <button className="btn-editar" onClick={() => setEditando(true)}>Editar</button>
          <button className="btn-eliminar" onClick={() => onDelete(tarea.id)}>Eliminar</button>
        </>
      )}
    </div>
  );
}

export default TodoItem;



