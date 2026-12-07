import { useEffect, useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import api from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';

export default function AdminLayout() {
  const [approveCount, setApproveCount] = useState(0);
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/users/load_approve_count')
      .then((res) => setApproveCount(res.data.approve_count))
      .catch(() => {});
  }, []);

  const handleLogout = async (e) => {
    e.preventDefault();
    await logout();
    navigate('/login');
  };

  return (
    <div className="manageoo-shell manageoo-admin-bg">
      <nav className="navbar navbar-light navbar-expand-sm my-navbar">
        <Link to="/admin/home" className="navbar-brand navbar-brand-manageoo ml-2 text-success">
          Manageoo
        </Link>
        <button className="navbar-toggler" data-toggle="collapse" data-target="#colnavAdmin">
          <span className="navbar-toggler-icon ham"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-between" id="colnavAdmin">
          <ul className="navbar-nav ml-auto">
            <li className="nav-item">
              <Link to="/admin/home" className="nav-link">Home</Link>
            </li>
            <li className="nav-item">
              <Link to="/admin/projects" className="nav-link">Projects</Link>
            </li>
            <li className="nav-item">
              <Link to="/admin/approvals" className="nav-link">
                {approveCount ? `Approvals (${approveCount})` : 'Approvals'}
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/admin/employees" className="nav-link">View Employees</Link>
            </li>
            <li className="nav-item">
              <Link to="/admin/reset-password" className="nav-link">Reset Password</Link>
            </li>
            <li className="nav-item">
              <a href="/logout" onClick={handleLogout} className="nav-link">Logout</a>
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