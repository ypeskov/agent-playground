import { Link } from '@tanstack/react-router';
import './Navigation.css';

function Navigation() {
  return (
    <nav className="navigation">
      <Link
        to="/"
        className="nav-link"
        activeProps={{ className: 'nav-link active' }}
      >
        Home
      </Link>
      <Link
        to="/game"
        className="nav-link"
        activeProps={{ className: 'nav-link active' }}
      >
        Play Game
      </Link>
    </nav>
  );
}

export default Navigation;
