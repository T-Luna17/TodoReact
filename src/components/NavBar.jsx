import React from "react";
import { useNavigate } from "react-router-dom";

function NavBar() {
  const today = new Date().toLocaleDateString();
  const usuario = JSON.parse(localStorage.getItem("usuario"));
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("usuario");
    navigate("/"); // redirige a la página de login usando React Router
  };

  return (
    <header className="header">
      <h1>To Do List</h1>
      
      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
        <span>
          {usuario ? `👤 ${usuario.nombre}` : "Invitado"}
        </span>
        <span>📅 {today}</span>

        {usuario && (
          <button onClick={handleLogout} className="btn-eliminar">
            Cerrar Sesión
          </button>
        )}
      </div>
    </header>
  );
}

export default NavBar;
