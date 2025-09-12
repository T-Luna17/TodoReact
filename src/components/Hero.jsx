import React from "react";
import { Link } from "react-router-dom";
function Hero() {
  return (
    <section className="hero">
      <h1>Organiza tu vida con nuestra To-Do List ✨</h1>
      <p>
        Gestiona tus tareas fácilmente, establece prioridades y mantente
        enfocado en lo que realmente importa.
      </p>
      <Link to="/Sesion" className="btn">¡Empieza Ahora!</Link>
    </section>
  );
}

export default Hero;
