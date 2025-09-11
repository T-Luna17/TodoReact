import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Inicio from "../pages/Inicio";
import Sesion from "../pages/Sesion";

function Routing() {
    return (
        <Router>
            <Routes>
                <Route path="/tareas" element={<Inicio/>}/>
                <Route path="/" element={<Sesion/>}/>
            </Routes>
        </Router>
    )
}

export default Routing;