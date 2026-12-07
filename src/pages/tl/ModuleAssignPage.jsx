import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axiosClient';

export default function ModuleAssignPage() {
  const [projects, setProjects] = useState([]);
  const [project, setProject] = useState('');
  const [moduleName, setModuleName] = useState('');
  const [description, setDescription] = useState('');
  const [requirement, setRequirement] = useState(null);
  const [startdate, setStartdate] = useState('');
  const [enddate, setEnddate] = useState('');
  const [alert, setAlert] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/app/moduleassignpage')
      .then((res) => setProjects(res.data.projects || []))
      .catch(() => {});
  }, []);

  const validate = () => {
    const sdat = new Date(startdate);
    const edat = new Date(enddate);
    const today = new Date();
    if (sdat < today) {
      window.alert('Start date cannot be befor today');
      return false;
    }
    if (edat < sdat) {
      window.alert('Enddate cannot be before startdate');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    if (!validate()) return;

    const payload = new FormData();
    payload.append('project', project);
    payload.append('module_name', moduleName);
    payload.append('description', description);
    if (requirement) payload.append('requirement', requirement);
    payload.append('startdate', startdate);
    payload.append('enddate', enddate);

    try {
      const res = await api.post('/projects/assignmodule', payload);
      setAlert({ type: 'success', message: res.data.message });
      setTimeout(() => navigate('/tl/modules'), 1000);
    } catch (err) {
      setAlert({ type: 'warning', message: err.response?.data?.message || 'Error creating module' });
    }
  };

  return (
    <>
      <style>{`
        .dark-mod-card {
          background-color: #1e1e1e;
          border: 1px solid #2e2e2e;
          margin-bottom: 5%;
          color: #e0e0e0;
        }
        .dark-mod-header {
          background: linear-gradient(90deg, #00c853, #1b5e20);
        }
        .dark-mod-input {
          background-color: #2b2b2b !important;
          color: #e0e0e0 !important;
          border: 1px solid #3d3d3d !important;
        }
      `}</style>

      {alert && (
        <div className={`alert alert-${alert.type === 'warning' ? 'danger' : 'success'} alert-dismissible text-center`} role="alert">
          <h2 style={{ textAlign: 'center' }}>{alert.message}</h2>
          <button type="button" className="close" onClick={() => setAlert(null)}>&times;</button>
        </div>
      )}

      <div className="container mt-5">
        <div className="card shadow-lg rounded-3 dark-mod-card">
          <div className="card-header text-white dark-mod-header">
            <h4 className="mb-0">📌 Assign Modules </h4>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label font-weight-bold">Select Project</label>
                <select
                  className="form-control dark-mod-input"
                  required
                  value={project}
                  onChange={(e) => setProject(e.target.value)}
                >
                  <option value="">-- Choose Project --</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>{p.project_name}</option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label font-weight-bold">Module Name</label>
                <input
                  type="text"
                  className="form-control dark-mod-input"
                  placeholder="Enter module name"
                  required
                  value={moduleName}
                  onChange={(e) => setModuleName(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label font-weight-bold">Module Description</label>
                <textarea
                  className="form-control dark-mod-input"
                  rows="3"
                  placeholder="Enter module description"
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                ></textarea>
              </div>

              <div className="mb-3">
                <label className="form-label font-weight-bold">Module Requirement</label>
                <input
                  type="file"
                  className="form-control dark-mod-input"
                  required
                  onChange={(e) => setRequirement(e.target.files[0] || null)}
                />
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label font-weight-bold">Start Date</label>
                  <input
                    type="date"
                    className="form-control dark-mod-input"
                    required
                    value={startdate}
                    onChange={(e) => setStartdate(e.target.value)}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label font-weight-bold">End Date</label>
                  <input
                    type="date"
                    className="form-control dark-mod-input"
                    required
                    value={enddate}
                    onChange={(e) => setEnddate(e.target.value)}
                  />
                </div>
              </div>

              <div className="d-grid text-center">
                <button type="submit" className="btn btn-success btn-lg">
                  ✅ Assign Module
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}