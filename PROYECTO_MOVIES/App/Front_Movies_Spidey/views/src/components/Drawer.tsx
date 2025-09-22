// Drawer.tsx

import "../styles/home.css";
import { Link } from "react-router-dom";

const menuItems = [
  { path: "/home", label: "Home" },
  { path: "/agregar", label: "Agregar Pelicula" },
  { path: "/eliminar", label: "Eliminar Pelicula" },
  { path: "/editar", label: "Editar Pelicula" },
  { path: "/consultar", label: "Consultar peliculas" },
  { path: "/salir", label: "Salir" },
];

function DrawNavigation() {
  return (
    <nav className="navbar bg-body-tertiary fixed-top">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/home">
          🎬
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#offcanvasNavbar"
          aria-controls="offcanvasNavbar"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className="offcanvas offcanvas-end"
          tabIndex={-1}
          id="offcanvasNavbar"
          aria-labelledby="offcanvasNavbarLabel"
        >
          <div className="offcanvas-header">
            <h5 className="offcanvas-title" id="offcanvasNavbarLabel">
              Menú
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            ></button>
          </div>
          <div className="offcanvas-body">
            <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
              {menuItems.map((item) => (
                <li className="nav-item" key={item.path}>
                  <Link className="nav-link" to={item.path}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default DrawNavigation;
