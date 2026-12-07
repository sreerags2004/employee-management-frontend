import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axiosClient';

export default function TlDevPage() {
  const [modules, setModules] = useState([]);
  const [alert, setAlert] = useState(null);

  const loadModules = () => {
    api.get('/app/tldev')
      .then((res) => setModules(res.data.modules || []))
      .catch(() => {});
  };

  useEffect(() => {
    loadModules();
  }, []);

  const handleDelete = async (moduleId) => {
    if (!window.confirm('are you sure you want to delete ')) return;
    setAlert(null);
    try {
      const res = await api.delete(`/projects/deletemodule/${moduleId}`);
      setAlert({ type: 'success', message: res.data.message });
      loadModules();
    } catch (err) {
      setAlert({ type: 'warning', message: err.response?.data?.message || 'Error deleting module' });
    }
  };

  return (
    <>
      {alert && (
        <div className={`alert alert-${alert.type === 'warning' ? 'danger' : 'success'} alert-dismissible text-center`} role="alert">
          <h2 style={{ textAlign: 'center' }}>{alert.message}</h2>
          <button type="button" className="close" onClick={() => setAlert(null)}>&times;</button>
        </div>
      )}

      <div className="container my-5">
        <h2 className="text-center text-success mb-4">Modules Assigned to Your Developers</h2>
        <div className="table-responsive">
          <table className="table table-bordered text-center table-dark">
            <thead>
              <tr>
                <th>#</th>
                <th>Module Name</th>
                <th>Developer</th>
                <th>Project</th>
                <th>Status</th>
                <th>Start</th>
                <th>End</th>
                <th colSpan="2">Action</th>
              </tr>
            </thead>
            <tbody>
              {modules.length > 0 ? (
                modules.map((module, index) => (
                  <tr key={module.id}>
                    <td>{index + 1}</td>
                    <td>{module.module_name}</td>
                    <td>{module.developer_name || 'not assigned'}</td>
                    <td>{module.project_name}</td>
                    <td>
                      {module.status === 'completed' ? (
                        <span className="badge bg-success">Completed</span>
                      ) : module.status === 'in_progress' ? (
                        <span className="badge bg-warning text-dark">In Progress</span>
                      ) : (
                        <span className="badge bg-secondary">Not Started</span>
                      )}
                    </td>
                    <td>{module.startdate}</td>
                    <td>{module.enddate}</td>
                    <td colSpan="2" className="d-flex justify-content-center">
                      <Link to={`/tl/edit-module/${module.id}`} className="btn btn-primary">edit</Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(module.id)}
                        className="btn btn-danger ml-3"
                      >
                        delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-muted">No modules found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}