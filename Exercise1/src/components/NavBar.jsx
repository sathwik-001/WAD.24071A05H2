import { NavLink } from 'react-router-dom';

function NavBar({ isAuthenticated }) {
  return (
    <nav className="nav-bar">
      <NavLink to="/" end>Login</NavLink>
      {isAuthenticated && <NavLink to="/account">Account</NavLink>}
      {isAuthenticated && <NavLink to="/history">History</NavLink>}
      {isAuthenticated && <NavLink to="/transfer">Transfer</NavLink>}
      <NavLink to="/contact">Contact</NavLink>
    </nav>
  );
}

export default NavBar;
