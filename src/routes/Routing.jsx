import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Inicio from "../pages/Inicio";
import Sesion from "../pages/Sesion";
import LandingPage from "../pages/LadingPage";
function Routing() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/Sesion" element={<Sesion/>}/>
                <Route path="/tareas" element={<Inicio />} />
            </Routes>
        </Router>
    )
}

export default Routing;