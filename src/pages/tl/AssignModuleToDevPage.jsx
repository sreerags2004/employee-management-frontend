import { useEffect, useState } from 'react';
import api from '../../api/axiosClient';

export default function AssignModuleToDevPage() {
  const [projects, setProjects] = useState([]);
  const [developers, setDevelopers] = useState([]);
  const [modules, setModules] = useState([]);
  const [project, setProject] = useState('');
  const [moduleId, setModuleId] = useState('');
  const [developer, setDeveloper] = useState('');
  const [startdate, setStartdate] = useState('');
  const [enddate, setEnddate] = useState('');
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    api.get('/projects/assign_module_todev')
      .then((res) => {
        setProjects(res.data.projects || []);
        setDevelopers(res.data.developers || []);
      })
      .catch(() => {});
  }, []);

  const toggleProject = async (projectId) => {
    setProject(projectId);
    setModuleId('');
    if (!projectId) {
      setModules([]);
      return;
    }
    try {
      const res = await api.get('/projects/toggleproject', { params: { project_id: projectId } });
      setModules(res.data.modules || []);
    } catch {
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    try {
      const res = await api.post('/projects/assign_module_todev', {
        module: Number(moduleId),
        developer: Number(developer),
        startdate,
        enddate,
      });
      setAlert({ type: 'success', message: res.data.message });
    } catch (err) {
      setAlert({ type: 'danger', message: err.response?.data?.message || 'Assignment failed' });
    }
  };

  return (
    <>
      <style>{`
        .assign-mod-heading {
          font-weight: 700;
          color: #1d3557;
          text-align: center;
          margin-bottom: 30px;
        }
        .assign-mod-label {
          font-weight: 600;
          color: #1d3557;
        }
        .assign-mod-input {
          border-radius: 12px;
          padding: 12px;
          height: 50px;
          border: 1px solid #ced4da;
          font-size: 15px;
        }
        .assign-mod-container {
          background: #ffffff;
          padding: 30px;
          border-radius: 15px;
          box-shadow: 0 6px 15px rgba(0,0,0,0.1);
          max-width: 700px;
          margin: auto;
        }
      `}</style>

      <div className="container mt-5">
        <h2 className="assign-mod-heading">🗂 Assign Module to Developer</h2>

        {alert && (
          <div className={`alert alert-${alert.type} mt-3 text-center`} style={{ borderRadius: '12px', fontWeight: 500 }}>
            {alert.message}
          </div>
        )}

        <div className="assign-mod-container mt-4">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="assign-mod-label">Select Project:</label>
              <select
                className="form-control assign-mod-input"
                required
                value={project}
                onChange={(e) => toggleProject(e.target.value)}
              >
                <option value="">-- Select Project --</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>{p.project_name}</option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="assign-mod-label">Select Module:</label>
              <select
                className="form-control assign-mod-input"
                required
                value={moduleId}
                onChange={(e) => setModuleId(e.target.value)}
              >
                <option value="">-- Select Module --</option>
                {modules.map((mdl) => (
                  <option key={mdl.id} value={mdl.id}>{mdl.module_name}</option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="assign-mod-label">Select Developer:</label>
              <select
                className="form-control assign-mod-input"
                required
                value={developer}
                onChange={(e) => setDeveloper(e.target.value)}
              >
                <option value="">-- Select Developer --</option>
                {developers.map((dev) => (
                  <option key={dev.id} value={dev.id}>{dev.username}</option>
                ))}
              </select>
            </div>

            <div className="row mb-3">
              <div className="col-md-6">
                <label className="assign-mod-label">Start Date:</label>
                <input
                  type="date"
                  className="form-control assign-mod-input"
                  value={startdate}
                  onChange={(e) => setStartdate(e.target.value)}
                />
              </div>
              <div className="col-md-6">
                <label className="assign-mod-label">End Date:</label>
                <input
                  type="date"
                  className="form-control assign-mod-input"
                  value={enddate}
                  onChange={(e) => setEnddate(e.target.value)}
                />
              </div>
            </div>

            <div className="text-center mt-4">
              <button type="submit" className="btn btn-success btn-lg shadow-sm" style={{ borderRadius: '12px' }}>
                Assign Module
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}