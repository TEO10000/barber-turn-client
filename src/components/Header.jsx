import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="header">
      <NavLink to="/" className="header-logo">
        ✂ Barber<span>Turn</span>
      </NavLink>
      <nav className="nav">
        <NavLink to="/slots"        className={({ isActive }) => isActive ? 'active' : ''}>
          Slots
        </NavLink>
        <NavLink to="/appointments" className={({ isActive }) => isActive ? 'active' : ''}>
          Turnos
        </NavLink>
      </nav>
    </header>
  );
}
