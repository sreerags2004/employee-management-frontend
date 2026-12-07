import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function TlHomePage() {
  const { auth } = useAuth();

  return (
    <>
      <style>{`
        .tl-dashboard {
          margin: 30px auto;
          padding: 20px;
          max-width: 1100px;
        }
        .tl-dashboard h2 {
          font-weight: bold;
          margin-bottom: 20px;
        }
        .tl-dashboard .card {
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s ease-in-out;
        }
        .tl-dashboard .card:hover {
          transform: scale(1.05);
        }
        .tl-dashboard .card a {
          text-decoration: none;
          color: inherit;
        }
      `}</style>

      <div className="tl-dashboard">
        <h2 className="text-center text-light">Welcome, {auth?.username} 👋</h2>
        <p className="text-muted text-center">Here are your Team Lead options:</p>

        <div className="row mt-4">
          <div className="col-md-4 mb-4">
            <div className="card text-center p-4 bg-light h-100">
              <Link to="/tl/project-update">
                <h5>📂 Update Projects Progress</h5>
                <p className="text-muted">Update Progress of your project</p>
              </Link>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card text-center p-4 bg-light h-100">
              <Link to="/tl/module-assign">
                <h5>👨‍💻 Create  Module</h5>
                <p className="text-muted">create modeules to devs under your supervision</p>
              </Link>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card text-center p-4 bg-light h-100">
              <Link to="/tl/modules">
                <h5>👥 Assigned Modules </h5>
                <p className="text-muted">Check Modules assigned for each developers</p>
              </Link>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card text-center p-4 bg-light h-100">
              <Link to="/tl/assign-module-todev">
                <h5>📂 Assign Modules To Dev</h5>
                <p className="text-muted">Assign Modules of Projects to each developer</p>
              </Link>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card text-center p-4 bg-light h-100">
              <Link to="/tl/dev-progresses">
                <h5>📊 Developer Progress</h5>
                <p className="text-muted">Track the status of ongoing projects</p>
              </Link>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card text-center p-4 bg-light h-100">
              <Link to="/tl/change-module-status">
                <h5>📊 Change Module Status</h5>
                <p className="text-muted">Change the status of Module on completion</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}