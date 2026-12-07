import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axiosClient';

export default function DevProgressPage() {
  const [modules, setModules] = useState([]);
  const [moduleId, setModuleId] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('');
  const [submitProgress, setSubmitProgress] = useState(null);
  const [alert, setAlert] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/projects/devprogress')
      .then((res) => setModules(res.data.modules || []))
      .catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    const payload = new FormData();
    payload.append('module', moduleId);
    payload.append('description', description);
    payload.append('status', status);
    if (submitProgress) payload.append('submit_progress', submitProgress);

    try {
      const res = await api.post('/projects/devprogress', payload);
      setAlert({ type: 'success', message: res.data.message });
      setTimeout(() => navigate('/dev/view-progress'), 1000);
    } catch (err) {
      setAlert({ type: 'warning', message: err.response?.data?.message || 'Error updating progress' });
    }
  };

  return (
    <>
      <style>{`
        .dark-dev-prog-box {
          background: #111;
          border-radius: 15px;
          box-shadow: 0px 0px 20px rgba(50, 205, 50, 0.3);
          padding: 30px;
          max-width: 600px;
          width: 100%;
          color: #32cd32;
        }
        .dark-dev-prog-label {
          font-weight: 600;
          color: #32cd32;
        }
        .dark-dev-prog-input {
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
        <div className="dark-dev-prog-box">
          <h2 className="text-center mb-4">Module Progress Update</h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="dark-dev-prog-label">Select Module</label>
              <select
                className="form-control dark-dev-prog-input"
                required
                value={moduleId}
                onChange={(e) => setModuleId(e.target.value)}
              >
                <option value="">-- Choose a module --</option>
                {modules.map((module) => (
                  <option key={module.id} value={module.id}>
                    {module.module_name} ({module.project_name})
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="dark-dev-prog-label">Notes</label>
              <textarea
                rows="4"
                placeholder="Enter details of your progress..."
                className="form-control dark-dev-prog-input"
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </div>

            <div className="mb-3">
              <label className="dark-dev-prog-label">Attach File (if any)</label>
              <input
                type="file"
                className="form-control dark-dev-prog-input"
                onChange={(e) => setSubmitProgress(e.target.files[0] || null)}
              />
            </div>

            <div className="mb-3">
              <label className="dark-dev-prog-label">Status</label>
              <select
                className="form-control dark-dev-prog-input"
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
              <button type="submit" className="btn btn-lime-submit">Update Progress</button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}