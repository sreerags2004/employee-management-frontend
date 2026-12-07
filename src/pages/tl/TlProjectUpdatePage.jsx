import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axiosClient';

export default function TlProjectUpdatePage() {
  const [projects, setProjects] = useState([]);
  const [project, setProject] = useState('');
  const [submitDate, setSubmitDate] = useState('');
  const [submitDescription, setSubmitDescription] = useState('');
  const [submitProgress, setSubmitProgress] = useState(null);
  const [status, setStatus] = useState('');
  const [alert, setAlert] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/projects/tl_project_update_view')
      .then((res) => setProjects(res.data.projects || []))
      .catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    const payload = new FormData();
    payload.append('project', project);
    payload.append('submit_date', submitDate);
    payload.append('submit_description', submitDescription);
    payload.append('status', status);
    if (submitProgress) payload.append('submit_progress', submitProgress);

    try {
      const res = await api.post('/projects/tl_project_update_view', payload);
      setAlert({ type: 'success', message: res.data.message });
      setTimeout(() => navigate('/tl/progress'), 1000);
    } catch (err) {
      setAlert({ type: 'warning', message: err.response?.data?.message || 'Error updating progress' });
    }
  };

  return (
    <>
      <style>{`
        .tl-update-box {
          background: #111;
          border-radius: 15px;
          box-shadow: 0px 0px 20px rgba(50, 205, 50, 0.3);
          padding: 30px;
          max-width: 600px;
          width: 100%;
          color: #32cd32;
        }
        .tl-update-label {
          font-weight: 600;
          color: #32cd32;
        }
        .tl-update-input {
          background-color: #000 !important;
          border: 1px solid #32cd32 !important;
          color: #32cd32 !important;
        }
        .btn-lime-submit {
          background-color: #32cd32;
          color: #000;
          font-weight: bold;
          border-radius: 10px;
          width: 100%;
        }
        .btn-lime-submit:hover {
          background-color: #28a428;
          color: #fff;
        }
      `}</style>

      {alert && (
        <div className={`alert alert-${alert.type === 'warning' ? 'danger' : 'success'} alert-dismissible text-center`} role="alert">
          <h2 style={{ textAlign: 'center' }}>{alert.message}</h2>
          <button type="button" className="close" onClick={() => setAlert(null)}>&times;</button>
        </div>
      )}

      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="tl-update-box">
          <h2 className="text-center mb-4">Daily Progress Submission</h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="tl-update-label">Select Project</label>
              <select
                className="form-control tl-update-input"
                required
                value={project}
                onChange={(e) => setProject(e.target.value)}
              >
                <option value="">-- Choose a project --</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>{p.project_name}</option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="tl-update-label">Date</label>
              <input
                type="date"
                className="form-control tl-update-input"
                required
                value={submitDate}
                onChange={(e) => setSubmitDate(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="tl-update-label">Progress Details</label>
              <textarea
                rows="4"
                placeholder="Enter today's progress..."
                className="form-control tl-update-input"
                required
                value={submitDescription}
                onChange={(e) => setSubmitDescription(e.target.value)}
              ></textarea>
            </div>

            <div className="mb-3">
              <label className="tl-update-label">Progress File</label>
              <input
                type="file"
                required
                className="form-control tl-update-input"
                onChange={(e) => setSubmitProgress(e.target.files[0] || null)}
              />
            </div>

            <div className="mb-3">
              <label className="tl-update-label">Status</label>
              <select
                className="form-control tl-update-input"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="">-- Select status --</option>
                <option value="in_progress">in_progress</option>
                <option value="delayed">Delayed</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div className="d-grid text-center">
              <button type="submit" className="btn btn-lime-submit">Submit Progress</button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}