import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axiosClient';

export default function AdminHomePage() {
  const [notifCount, setNotifCount] = useState(0);

  useEffect(() => {
    api.get('/app/load_notif_count')
      .then((res) => setNotifCount(res.data.count || 0))
      .catch(() => {});
  }, []);

  return (
    <>
      <style>{`
        .admin-dashboard {
          min-height: 90vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .admin-dashboard .card {
          border-radius: 20px;
          box-shadow: 0 6px 15px rgba(0, 0, 0, 0.2);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .admin-dashboard .card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 20px rgba(0, 0, 0, 0.3);
        }
        .admin-dashboard .card i {
          font-size: 40px;
          color: #28a745;
          margin-bottom: 15px;
        }
        .admin-dashboard .card-title {
          font-weight: bold;
          font-size: 20px;
        }
        .notif-badge {
          background-color: red;
          color: white;
          border-radius: 50%;
          padding: 4px 8px;
          font-size: 12px;
          font-weight: bold;
          vertical-align: middle;
          margin-left: 5px;
        }
      `}</style>

      <div className="container-fluid admin-dashboard">
        <div className="row text-center">
          <div className="col-md-4 mb-4">
            <div className="card p-4 h-100">
              <i className="fas fa-tasks"></i>
              <h5 className="card-title">Create Projects</h5>
              <p>Create projects  with deadlines and requirement.</p>
              <Link to="/admin/create-project" className="btn btn-success">Go</Link>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card p-4 h-100">
              <i className="fas fa-users-cog"></i>
              <h5 className="card-title">Assign Developers</h5>
              <p>Manage developers and assign them under specific Team Leads.</p>
              <Link to="/admin/assign-dev" className="btn btn-success">Go</Link>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card p-4 h-100">
              <i className="fas fa-bell"></i>
              <h5 className="card-title">Notifications</h5>
              <p>Check updates on project completion and TL submissions.</p>
              <Link to="/admin/notifications" className="btn btn-success">
                <p className="mb-0">
                  {notifCount > 0 ? (
                    <>view <span className="notif-badge">{notifCount}</span></>
                  ) : (
                    'View'
                  )}
                </p>
              </Link>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card p-4 h-100">
              <i className="fas fa-chart-line"></i>
              <h5 className="card-title">Teamlead Progresses</h5>
              <p>View project Progress and change status.</p>
              <Link to="/admin/tl-progresses" className="btn btn-success">View</Link>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card p-4 h-100">
              <i className="fas fa-check-circle"></i>
              <h5 className="card-title">View Developers</h5>
              <p>Developers Working unser each Teamlead.</p>
              <Link to="/admin/dev-progresses" className="btn btn-success">Go</Link>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card p-4 h-100">
              <i className="fas fa-user-shield"></i>
              <h5 className="card-title">Assign to Project Teamlead</h5>
              <p>View, edit, or delete Team Leads and Developers in the system.</p>
              <Link to="/admin/assign-project-tl" className="btn btn-success">Manage</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}