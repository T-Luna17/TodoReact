import { Link } from "react-router-dom";

function NavBarLogin({mostrarFormularioInicio,mostrarFormularioRegistro}) {
  return (
    <header className="header">
      <h1>Mi App</h1>
      <nav>
        <Link to="/" style={linkStyle}>Inicio</Link>
        <Link onClick={mostrarFormularioInicio} style={linkStyle}>Iniciar Sesión</Link>
        <Link onClick={mostrarFormularioRegistro} style={linkStyle}>Registrarse</Link>
      </nav>
    </header>
  );
}

const linkStyle = {
  margin: "0 10px",
  textDecoration: "none",
  color: "white",
  fontWeight: "bold",
};

export default NavBarLogin;
