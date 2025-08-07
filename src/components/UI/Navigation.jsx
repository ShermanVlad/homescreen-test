import { Link, useLocation } from 'react-router-dom';
import './Navigation.css';

const Navigation = () => {
  const location = useLocation();

  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link 
          to="/" 
          className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
        >
          Dashboard
        </Link>
        <Link 
          to="/transactions" 
          className={`nav-link ${location.pathname === '/transactions' ? 'active' : ''}`}
        >
          Transactions
        </Link>
      </div>
    </nav>
  );
};

export default Navigation; 