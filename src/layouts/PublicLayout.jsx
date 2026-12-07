import { Link, Outlet } from 'react-router-dom';

export default function PublicLayout() {
  return (
    <div className="manageoo-shell manageoo-public-bg">
      <nav className="navbar navbar-light navbar-expand-sm my-navbar">
        <Link to="/" className="navbar-brand navbar-brand-manageoo text-success">
          Manageoo
        </Link>
        <button className="navbar-toggler" data-toggle="collapse" data-target="#colnav">
          <span className="navbar-toggler-icon ham"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-between" id="colnav">
          <ul className="navbar-nav ml-auto">
            <li className="nav-item">
              <Link to="/" className="nav-link">Home</Link>
            </li>
            <li className="nav-item">
              <Link to="/about" className="nav-link">About Us</Link>
            </li>
            <li className="nav-item">
              <Link to="/login" className="nav-link">Login</Link>
            </li>
          </ul>
        </div>
      </nav>
      <main className="manageoo-main">
        <Outlet />
      </main>
      <footer className="text-light text-center py-4 manageoo-footer">
        <div>
          <p className="mb-2">&copy; 2024 Manageoo. All rights reserved.</p>
          <div>
            <a href="#fb" className="text-light mx-2"><i className="fab fa-facebook fa-lg"></i></a>
            <a href="#ig" className="text-light mx-2"><i className="fab fa-instagram fa-lg"></i></a>
            <a href="#tw" className="text-light mx-2"><i className="fab fa-twitter fa-lg"></i></a>
          </div>
        </div>
      </footer>
    </div>
  );
}