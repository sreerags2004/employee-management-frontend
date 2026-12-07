import { useEffect, useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import api from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';

export default function TlLayout() {
  const [notifCount, setNotifCount] = useState(0);
  const [prjCount, setPrjCount] = useState(0);
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/app/load_notif_count')
      .then((res) => setNotifCount(res.data.count || 0))
      .catch(() => {});
    api.get('/app/load_as_prj_count')
      .then((res) => setPrjCount(res.data.count || 0))
      .catch(() => {});
  }, []);

  const handleLogout = async (e) => {
    e.preventDefault();
    await logout();
    navigate('/login');
  };

  return (
    <>
      <style>{`
        .manageoo-tl-bg {
          background: linear-gradient(#cbffd7 0%, black 100%);
        }
        .tl-notification-dot {
          position: absolute;
          top: 0px;
          right: 10px;
          height: 18px;
          width: 18px;
          background-color: red;
          border-radius: 50%;
          color: white;
          font-size: 12px;
          font-weight: bold;
          text-align: center;
          line-height: 18px;
        }
      `}</style>
      <div className="manageoo-shell manageoo-tl-bg">
        <nav className="navbar navbar-light navbar-expand-sm my-navbar">
          <Link to="/tl/home" className="navbar-brand navbar-brand-manageoo text-success">
            Manageoo
          </Link>
          <button className="navbar-toggler" data-toggle="collapse" data-target="#colnavTl">
            <span className="navbar-toggler-icon ham"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-between" id="colnavTl">
            <ul className="navbar-nav ml-auto">
              <li className="nav-item">
                <Link to="/tl/home" className="nav-link">Home</Link>
              </li>
              <li className="nav-item position-relative">
                <Link to="/tl/notifications" className="nav-link">
                  Notifications
                  {notifCount > 0 && <span className="tl-notification-dot">{notifCount}</span>}
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/tl/projects" className="nav-link">
                  {prjCount ? `Assigned Projects (${prjCount})` : 'Assigned Projects'}
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/tl/progress" className="nav-link">My Progress</Link>
              </li>
              <li className="nav-item">
                <Link to="/tl/profile" className="nav-link">Profile</Link>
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
    </>
  );
}