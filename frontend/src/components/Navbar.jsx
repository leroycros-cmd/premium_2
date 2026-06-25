function Navbar({ loggedUser, onLogout }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#">
          Premium Services
        </a>

        <div className="navbar-nav ms-auto">
          <a className="nav-link" href="#">Inicio</a>
          <a className="nav-link" href="#">Servicios</a>
          <a className="nav-link" href="#">Proveedores</a>
          <a className="nav-link" href="#">Contacto</a>
        </div>

        <div className="d-flex align-items-center gap-3 ms-3">
          <span className="text-white">
            Bienvenido, {loggedUser?.nombre}
          </span>

          <button
            className="btn btn-outline-light btn-sm"
            onClick={onLogout}
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;