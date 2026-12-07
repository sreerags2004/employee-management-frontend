import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api/axiosClient';

export default function DevEditProgressPage() {
  const { id } = useParams();
  const [modules, setModules] = useState([]);
  const [moduleId, setModuleId] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('');
  const [currentFile, setCurrentFile] = useState(null);
  const [submitProgress, setSubmitProgress] = useState(null);
  const [alert, setAlert] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/projects/deveditprogress/${id}`)
      .then((res) => {
        setModules(res.data.modules || []);
        const prog = res.data.progress;
        if (prog) {
          setModuleId(String(prog.module_id || ''));
          setDescription(prog.submit_description || '');
          setStatus(prog.status || '');
          setCurrentFile(prog.submit_progress || null);
        }
      })
      .catch(() => {});
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    const payload = new FormData();
    payload.append('module', moduleId);
    payload.append('description', description);
    payload.append('status', status);
    if (submitProgress) payload.append('submit_progress', submitProgress);

    try {
      const res = await api.post(`/projects/deveditprogress/${id}`, payload);
      setAlert({ type: 'success', message: res.data.message });
      setTimeout(() => navigate('/dev/view-progress'), 1000);
    } catch (err) {
      setAlert({ type: 'warning', message: err.response?.data?.message || 'Error updating progress' });
    }
  };

  return (
    <>
      <style>{`
        .dark-edit-prog-box {
          background: #111;
          border-radius: 15px;
          box-shadow: 0px 0px 20px rgba(50, 205, 50, 0.3);
          padding: 30px;
          max-width: 600px;
          width: 100%;
          color: #32cd32;
        }
        .dark-edit-prog-label {
          font-weight: 600;
          color: #32cd32;
        }
        .dark-edit-prog-input {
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
        <div className="dark-edit-prog-box">
          <h2 className="text-center mb-4">Edit Module Progress</h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="dark-edit-prog-label">Select Module</label>
              <select
                className="form-control dark-edit-prog-input"
                required
                value={moduleId}
                onChange={(e) => setModuleId(e.target.value)}
              >
                <option value="">-- Choose a module --</option>
                {modules.map((mod) => (
                  <option key={mod.id} value={mod.id}>{mod.module_name}</option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="dark-edit-prog-label">Notes</label>
              <textarea
                rows="4"
                placeholder="Enter details of your progress..."
                className="form-control dark-edit-prog-input"
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </div>

            <div className="mb-3">
              <label className="dark-edit-prog-label">Attach File (if any)</label>
              <input
                type="file"
                className="form-control dark-edit-prog-input"
                onChange={(e) => setSubmitProgress(e.target.files[0] || null)}
              />
              {currentFile && <small className="text-success">Current file: {currentFile}</small>}
            </div>

            <div className="mb-3">
              <label className="dark-edit-prog-label">Status</label>
              <select
                className="form-control dark-edit-prog-input"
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