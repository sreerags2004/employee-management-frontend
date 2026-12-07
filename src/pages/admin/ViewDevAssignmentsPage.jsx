import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axiosClient';

export default function ViewDevAssignmentsPage() {
  const [teamleads, setTeamleads] = useState([]);
  const [selectedTl, setSelectedTl] = useState('');
  const [developers, setDevelopers] = useState([]);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    api.get('/projects/viewdevassignments')
      .then((res) => setTeamleads(res.data.teamleads || []))
      .catch(() => {});
  }, []);

  const loadDevs = async () => {
    if (!selectedTl) return;
    try {
      const res = await api.get('/projects/tl_assigned_devs', { params: { tl_id: selectedTl } });
      setDevelopers(res.data.developers || []);
      setSearched(true);
    } catch {
    }
  };

  return (
    <>
      <style>{`
        .dev-assign-heading {
          font-weight: 700;
          color: #1d3557;
          text-align: center;
          margin-bottom: 30px;
        }
        .dev-assign-card {
          border: none;
          border-radius: 15px;
          transition: all 0.3s ease-in-out;
          background: #ffffff;
          text-align: center;
        }
        .dev-assign-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
        }
        .dev-assign-card-title {
          font-size: 20px;
          font-weight: 700;
          color: #007bff;
        }
      `}</style>

      <div className="container mt-5">
        <h2 className="dev-assign-heading">👨‍💻 Team Lead - Developer Assignments</h2>

        <div className="mb-4">
          <label className="font-weight-bold text-dark">Select Team Lead:</label>
          <select
            className="form-control"
            style={{ borderRadius: '10px', height: '50px' }}
            value={selectedTl}
            onChange={(e) => setSelectedTl(e.target.value)}
          >
            <option value=""> -- Select Team Lead --</option>
            {teamleads.map((tl) => (
              <option key={tl.id} value={tl.id}>{tl.username}</option>
            ))}
          </select>
        </div>

        <div className="text-center mb-4">
          <button
            type="button"
            onClick={loadDevs}
            className="btn btn-success btn-lg px-5 shadow-sm"
            style={{ borderRadius: '10px', fontWeight: 600 }}
          >
            Load Assigned Developers
          </button>
        </div>

        <div className="row g-4">
          {developers.map((dev) => (
            <div key={dev.id} className="col-md-4 col-sm-6 mb-3">
              <div className="card shadow-sm p-4 dev-assign-card">
                <h5 className="dev-assign-card-title">{dev.username}</h5>
                <p className="card-text text-muted" style={{ fontSize: '15px' }}>
                  <strong>Email:</strong> {dev.email} <br />
                  <strong>Department:</strong> {dev.department}<br />
                  <strong>Module:</strong> {dev.modules.join(', ')}<br />
                  <strong>Projects:</strong> {dev.projects.join(', ')}<br />
                  <Link to={`/admin/dev-view-progress/${dev.id}`} className="text-primary">
                    View Progress
                  </Link>
                </p>
              </div>
            </div>
          ))}

          {searched && developers.length === 0 && (
            <div className="col-12">
              <p className="text-center text-muted" style={{ fontSize: '18px', fontWeight: 500, marginTop: '20px' }}>
                No developers assigned to this Team Lead.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}