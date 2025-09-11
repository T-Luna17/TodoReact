import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registrarUsuario } from "../services/services";

function Registrarse() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();

  async function manejarRegistro() {
    if (!nombre || !email || !password) {
      setMensaje("⚠️ Llena todos los campos");
      return;
    }
    try {
      const nuevoUsuario = { nombre, email, password };
      const saved = await registrarUsuario(nuevoUsuario);
      localStorage.setItem("usuario", JSON.stringify(saved));
      setMensaje("✅ Registro exitoso");
      navigate("/"); // ir a tareas
    } catch {
      setMensaje("❌ Error al registrar");
    }
  }

  return (
    <div className="form-container">
      <h2>Registrarse</h2>
      <input type="text" placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button onClick={manejarRegistro}>Registrarse</button>
      <p className="mensaje">{mensaje}</p>
    </div>
  );
}

export default Registrarse;

