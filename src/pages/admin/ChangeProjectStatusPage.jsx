import { useEffect, useState } from 'react';
import api from '../../api/axiosClient';

export default function ChangeProjectStatusPage() {
  const [projects, setProjects] = useState([]);
  const [project, setProject] = useState('');
  const [status, setStatus] = useState('');
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    api.get('/projects/changeprojectstatus')
      .then((res) => setProjects(res.data.projects || []))
      .catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    try {
      const res = await api.post('/projects/changeprojectstatus', {
        project: Number(project),
        status,
      });
      setAlert({ type: 'success', message: res.data.message });
    } catch (err) {
      setAlert({ type: 'danger', message: err.response?.data?.message || 'Update failed' });
    }
  };

  return (
    <>
      <style>{`
        .dark-status-box {
          background: #111;
          border-radius: 15px;
          box-shadow: 0px 0px 20px rgba(50, 205, 50, 0.3);
          padding: 30px;
          max-width: 600px;
          width: 100%;
        }
        .dark-status-label {
          font-weight: 600;
          color: #32cd32;
        }
        .dark-status-select {
          background-color: #000 !important;
          border: 1px solid #32cd32 !important;
          color: #32cd32 !important;
        }
        .dark-status-select:focus {
          box-shadow: 0 0 8px #32cd32;
          border-color: #32cd32;
          background-color: #000;
          color: #32cd32;
        }
        .btn-lime-submit {
          background-color: #32cd32;
          color: #000;
          font-weight: bold;
          border-radius: 10px;
          transition: all 0.3s ease-in-out;
          width: 100%;
        }
        .btn-lime-submit:hover {
          background-color: #28a428;
          color: #fff;
        }
      `}</style>

      {alert && (
        <div className={`alert alert-${alert.type} alert-dismissible text-center`} role="alert">
          <h2 style={{ textAlign: 'center' }}>{alert.message}</h2>
          <button type="button" className="close" onClick={() => setAlert(null)}>&times;</button>
        </div>
      )}

      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="dark-status-box">
          <h2 className="text-center mb-4 text-success"> Change Project Status</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="dark-status-label">Select Project</label>
              <select
                className="form-control dark-status-select"
                required
                value={project}
                onChange={(e) => setProject(e.target.value)}
              >
                <option value="">-- Choose a project --</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.project_name} ({p.teamlead_name})
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="dark-status-label">Status</label>
              <select
                className="form-control dark-status-select"
                required
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="">-- Select status --</option>
                <option value="in_progress">In Progress</option>
                <option value="delayed">Delayed</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div className="d-grid">
              <button type="submit" className="btn btn-lime-submit">Update Status</button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}