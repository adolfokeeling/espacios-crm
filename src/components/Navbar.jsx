import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <header className="navbar">

            <div className="brand">
                <h2>OFICINAS ESPACIOS</h2>
                <span>Real Estate Management</span>
            </div>

            <nav className="nav-links">
                <NavLink to="/">Inicio</NavLink>
                <NavLink to="/usuarios">Usuarios</NavLink>
                <NavLink to="/publicaciones">Publicaciones</NavLink>
            </nav>

        </header>
    );
}

export default Navbar;