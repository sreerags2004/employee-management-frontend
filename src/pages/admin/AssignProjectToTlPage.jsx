import { useEffect, useState } from 'react';
import api from '../../api/axiosClient';

export default function AssignProjectToTlPage() {
  const [teamleads, setTeamleads] = useState([]);
  const [projecks, setProjecks] = useState([]);
  const [project, setProject] = useState('');
  const [teamlead, setTeamlead] = useState('');
  const [startdate, setStartdate] = useState('');
  const [enddate, setEnddate] = useState('');
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    api.get('/projects/assign_project_totl')
      .then((res) => {
        setTeamleads(res.data.teamleads || []);
        setProjecks(res.data.projecks || []);
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    try {
      const res = await api.post('/projects/assign_project_totl', {
        project: Number(project),
        teamlead: Number(teamlead),
        startdate,
        enddate,
      });
      setAlert({ type: 'success', message: res.data.message });
    } catch (err) {
      setAlert({ type: 'danger', message: err.response?.data?.message || 'Error assigning project' });
    }
  };

  return (
    <>
      <style>{`
        .assign-tl-heading {
          font-weight: 700;
          color: #1d3557;
          text-align: center;
          margin-bottom: 30px;
        }
        .assign-tl-label {
          font-weight: 600;
          color: #1d3557;
        }
        .assign-tl-input {
          border-radius: 12px;
          padding: 12px;
          height: 50px;
          border: 1px solid #ced4da;
          font-size: 15px;
          transition: 0.3s;
        }
        .assign-tl-input:focus {
          border-color: #28a745;
          box-shadow: 0 0 8px rgba(40, 167, 69, 0.5);
        }
        .assign-tl-btn {
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          padding: 12px 30px;
          transition: 0.3s ease-in-out;
        }
        .assign-tl-btn:hover {
          background: #218838;
          transform: translateY(-3px);
          box-shadow: 0 6px 15px rgba(0,0,0,0.2);
        }
        .assign-tl-container {
          background: #ffffff;
          padding: 30px;
          border-radius: 15px;
          box-shadow: 0 6px 15px rgba(0,0,0,0.1);
          max-width: 700px;
          margin: auto;
        }
      `}</style>

      <div className="container mt-5">
        <h2 className="assign-tl-heading">🗂 Assign Project to Team Lead</h2>

        {alert && (
          <div className={`alert alert-${alert.type} mt-3 text-center`} style={{ borderRadius: '12px', fontWeight: 500 }}>
            {alert.message}
          </div>
        )}

        <div className="assign-tl-container mt-4">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="assign-tl-label">Select Project:</label>
              <select
                className="form-control assign-tl-input"
                required
                value={project}
                onChange={(e) => setProject(e.target.value)}
              >
                <option value="">-- Select Project --</option>
                {projecks.map((p) => (
                  <option key={p.id} value={p.id}>{p.project_name}</option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="assign-tl-label">Select Team Lead:</label>
              <select
                className="form-control assign-tl-input"
                required
                value={teamlead}
                onChange={(e) => setTeamlead(e.target.value)}
              >
                <option value="">-- Select Team Lead --</option>
                {teamleads.map((tl) => (
                  <option key={tl.id} value={tl.id}>{tl.username}</option>
                ))}
              </select>
            </div>

            <div className="row mb-3">
              <div className="col-md-6">
                <label className="assign-tl-label">Start Date:</label>
                <input
                  type="date"
                  className="form-control assign-tl-input"
                  required
                  value={startdate}
                  onChange={(e) => setStartdate(e.target.value)}
                />
              </div>
              <div className="col-md-6">
                <label className="assign-tl-label">End Date:</label>
                <input
                  type="date"
                  className="form-control assign-tl-input"
                  required
                  value={enddate}
                  onChange={(e) => setEnddate(e.target.value)}
                />
              </div>
            </div>

            <div className="text-center mt-4">
              <button type="submit" className="btn btn-success btn-lg shadow-sm assign-tl-btn">
                Assign Project
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}