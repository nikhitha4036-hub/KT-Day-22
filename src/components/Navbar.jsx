import { NavLink, Link } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <header className="navbar">
      <Link className="brand" to="/" aria-label="Smartlogix Workforce home">
        <span className="brand-mark"><i></i><i></i><i></i></span>
        <span>Smartlogix<span>Workforce</span></span>
      </Link>
      <nav aria-label="Primary navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/services">Services</NavLink>
      </nav>
      <a className="nav-cta" href="/contact">Find Talent <span>→</span></a>
    </header>
  )
}

export default Navbar
