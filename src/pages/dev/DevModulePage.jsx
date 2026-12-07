import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { MEDIA_BASE_URL } from '../../api/axiosClient';

export default function DevModulePage() {
  const [modules, setModules] = useState([]);
  const [alert, setAlert] = useState(null);

  const loadModules = () => {
    api.get('/app/devmodule')
      .then((res) => setModules(res.data.modules || []))
      .catch(() => {});
  };

  useEffect(() => {
    loadModules();
  }, []);

  const handleStart = async (moduleId) => {
    setAlert(null);
    try {
      const res = await api.post(`/projects/devmodulestatus/${moduleId}`);
      setAlert({ type: 'success', message: res.data.message });
      loadModules();
    } catch (err) {
      setAlert({ type: 'warning', message: err.response?.data?.message || 'Error starting module' });
    }
  };

  const truncateWords = (str, count) => {
    if (!str) return '';
    const words = str.split(/\s+/);
    return words.length > count ? words.slice(0, count).join(' ') + '...' : str;
  };

  return (
    <>
      {alert && (
        <div className={`alert alert-${alert.type === 'warning' ? 'danger' : 'success'} alert-dismissible text-center`} role="alert">
          <h2 style={{ textAlign: 'center' }}>{alert.message}</h2>
          <button type="button" className="close" onClick={() => setAlert(null)}>&times;</button>
        </div>
      )}

      <div className="container mt-4">
        <h2 className="mb-4 text-center text-dark">My Tasks</h2>

        {modules.length > 0 ? (
          <div className="row">
            {modules.map((module) => (
              <div key={module.id} className="col-md-4 mb-4">
                <div className="card shadow-sm h-100 border-0">
                  <div className="card-body">
                    <h5 className="card-title text-dark">{module.module_name}</h5>
                    <p className="card-text text-muted">
                      <strong>Description:</strong> {truncateWords(module.description, 15)} <br />
                      <strong>Start Date:</strong> {module.startdate} <br />
                      <strong>End Date:</strong> {module.enddate}
                    </p>
                  </div>
                  <div className="card-footer bg-white border-0 d-flex justify-content-around">
                    {module.status === 'not_started' && (
                      <button
                        type="button"
                        onClick={() => handleStart(module.id)}
                        className="btn btn-sm btn-warning"
                      >
                        start
                      </button>
                    )}
                    {module.status === 'in_progress' && (
                      <Link to="/dev/progress" className="btn btn-sm btn-danger">
                        submit
                      </Link>
                    )}
                    {module.status === 'completed' && (
                      <button type="button" className="btn btn-sm btn-info" disabled>
                        completed
                      </button>
                    )}
                    {module.requirement && (
                      <a
                        href={`${MEDIA_BASE_URL}${module.requirement}`}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-sm btn-success"
                      >
                        <i className="fas fa-eye"></i> requirement
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="alert alert-info text-center">
            <i className="fas fa-folder-open"></i> No modules assigned yet.
          </div>
        )}
      </div>
    </>
  );
}