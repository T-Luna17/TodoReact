import FormularioInicio from "../components/Iniciar";
import FormularioRegistro from "../components/Registrarse";
import NavBarLogin from "../components/Nav";
import "../style/style.css";
import "../style/Registrarse.css";

import { useState } from "react";
function Sesion() {
  const [mostrarFormularioInicio, setMostrarFormularioInicio] = useState(false);
  const [mostrarFormularioRegistro, setMostrarFormularioRegistro] = useState(true);

  const mostraRegistro = () =>{
    setMostrarFormularioRegistro(true)
    setMostrarFormularioInicio(false)
  }
  const mostraInicio = () =>{
    setMostrarFormularioRegistro(false)
    setMostrarFormularioInicio(true)
  }

  return (
    <div>
      <NavBarLogin mostrarFormularioInicio={mostraInicio} mostrarFormularioRegistro={mostraRegistro}/>
      {mostrarFormularioInicio && <FormularioInicio />}
      {mostrarFormularioRegistro && <FormularioRegistro />}
    </div>
  );
}

export default Sesion;