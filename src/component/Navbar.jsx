import { NavLink } from "react-router-dom";

function Navbar() {
  const linkClassName = ({ isActive }) => `nav-link${isActive ? " active" : ""}`;

  return (
    <nav className="navbar navbar-expand-xxl navbar-dark app-navbar" aria-label="Main navigation">
      <div className="container-fluid">
        <NavLink to="/" className="navbar-brand">
          <span className="brand-mark" aria-hidden="true">RP</span>
          <span className="brand-copy">
            React Practice
            <small>Components &amp; products</small>
          </span>
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
          aria-controls="navbarNavAltMarkup"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div className="navbar-nav ms-auto">
            <NavLink to="/" end className={linkClassName}>Home</NavLink>
            <NavLink to="/databinding" end className={linkClassName}>Data binding</NavLink>
            <NavLink to="/products" end className={linkClassName}>Search</NavLink>
            <NavLink to="/product-list" end className={linkClassName}>Product list</NavLink>
            <NavLink to="/product" end className={linkClassName}>Products</NavLink>
            <NavLink to="/uncontrolled" end className={linkClassName}>Uncontrolled form</NavLink>
            <NavLink to="/controlled" end className={linkClassName}>Controlled form</NavLink>
            <NavLink to="/formik" end className={linkClassName}>Formik form</NavLink>
            <NavLink to="/offer" end className={linkClassName}>Offers</NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
