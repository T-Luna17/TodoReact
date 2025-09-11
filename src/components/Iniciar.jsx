import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUsuario } from "../services/services";

function IniciarSesion() {
  const [nombre, setNombre] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();

  async function manejarLogin() {
    if (!nombre || !password) {
      setMensaje("⚠️ Llena todos los campos");
      return;
    }
    try {
      const usuario = await loginUsuario(nombre, password);
      localStorage.setItem("usuario", JSON.stringify(usuario));
      setMensaje("✅ Sesión exitosa");
      navigate("/tareas"); // ir a tareas
    } catch (err) {
      setMensaje("❌ " + err.message);
    }
  }

  return (
    <div className="form-container">
      <h2>Iniciar Sesión</h2>
      <input type="text" placeholder="Usuario" value={nombre} onChange={(e) => setNombre(e.target.value)} />
      <input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button onClick={manejarLogin}>Iniciar Sesión</button>
      <p className="mensaje">{mensaje}</p>
    </div>
  );
}

export default IniciarSesion;

