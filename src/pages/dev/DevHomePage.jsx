import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axiosClient';

export default function DevHomePage() {
  const [user, setUser] = useState(null);
  const [modulesCount, setModulesCount] = useState(0);
  const [progressCount, setProgressCount] = useState(0);
  const [notifCount, setNotifCount] = useState(0);

  useEffect(() => {
    api.get('/app/devhome').then((res) => setUser(res.data)).catch(() => {});
    api.get('/app/devmodule').then((res) => setModulesCount((res.data.modules || []).length)).catch(() => {});
    api.get('/app/viewdevprogress').then((res) => setProgressCount((res.data.progresses || []).length)).catch(() => {});
    api.get('/app/load_notif_count').then((res) => setNotifCount(res.data.count || 0)).catch(() => {});
  }, []);

  return (
    <>
      <style>{`
        .dev-dashboard-container {
          max-width: 1100px;
          margin: 50px auto;
          padding: 0 20px 50px 20px;
        }
        .dev-dashboard-header {
          text-align: center;
          margin-bottom: 40px;
          color: #fff;
        }
        .dev-dashboard-header h2 {
          font-size: 36px;
          font-weight: 700;
          text-shadow: 1px 1px 5px rgba(0,0,0,0.4);
          margin-bottom: 10px;
        }
        .dev-dashboard-header p {
          color: #c1c1c1;
          font-size: 18px;
        }
        .dev-dashboard-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 25px;
        }
        .dev-tile {
          background: rgba(255, 255, 255, 0.1);
          border: 2px solid rgba(255,255,255,0.2);
          padding: 40px 20px;
          border-radius: 20px;
          text-align: center;
          transition: all 0.3s ease-in-out;
          cursor: pointer;
          color: #fff !important;
          text-decoration: none !important;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .dev-tile:hover {
          background: #10B981;
          color: #000 !important;
          transform: translateY(-5px) scale(1.05);
          border-color: #10B981;
        }
        .dev-tile i {
          font-size: 45px;
          margin-bottom: 15px;
        }
        .dev-tile span {
          font-size: 18px;
          font-weight: 600;
        }
        .dev-stats-grid {
          display: flex;
          justify-content: space-around;
          gap: 25px;
          margin-bottom: 40px;
          flex-wrap: wrap;
        }
        .dev-stat-box {
          background: rgba(255,255,255,0.1);
          padding: 25px 20px;
          border-radius: 15px;
          text-align: center;
          flex: 1 1 200px;
          transition: all 0.3s ease;
          color: #fff;
        }
        .dev-stat-box h3 {
          font-size: 28px;
          font-weight: 700;
          margin-bottom: 5px;
        }
        .dev-stat-box p {
          font-size: 16px;
          color: #c1c1c1;
        }
        .dev-stat-box:hover {
          background: #3B82F6;
          color: #fff;
          transform: translateY(-5px);
        }
      `}</style>

      <div className="dev-dashboard-container">
        <div className="dev-dashboard-header">
          <h2>🚀 Developer Dashboard</h2>
          <p>Quick access to your tasks and stats</p>
        </div>

        <div className="dev-stats-grid">
          <div className="dev-stat-box">
            <h3>{modulesCount}</h3>
            <p>Assigned Modules</p>
          </div>
          <div className="dev-stat-box">
            <h3>{progressCount}</h3>
            <p>Progress Reports</p>
          </div>
          <div className="dev-stat-box">
            <h3>{notifCount}</h3>
            <p>Unread Notifications</p>
          </div>
        </div>

        <div className="dev-dashboard-grid">
          <Link to="/dev/modules" className="dev-tile">
            <i className="fas fa-tasks"></i>
            <span>My Tasks</span>
          </Link>

          <Link to="/dev/progress" className="dev-tile">
            <i className="fas fa-chart-line"></i>
            <span>Update Progress</span>
          </Link>

          <Link to="/dev/notifications" className="dev-tile">
            <i className="fas fa-bell"></i>
            <span>Notifications</span>
          </Link>

          <Link to="/dev/profile" className="dev-tile">
            <i className="fas fa-user-circle"></i>
            <span>Profile</span>
          </Link>
        </div>
      </div>
    </>
  );
}