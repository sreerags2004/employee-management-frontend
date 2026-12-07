import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { MEDIA_BASE_URL } from '../../api/axiosClient';

export default function TlProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [alert, setAlert] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/app/tlprojects')
      .then((res) => setProjects(res.data.projects || []))
      .catch(() => {});
  }, []);

  const handleStartProject = async (projectId) => {
    setAlert(null);
    try {
      const res = await api.post(`/projects/start_project/${projectId}`);
      setAlert({ type: 'success', message: res.data.message });
      setTimeout(() => navigate('/tl/module-assign'), 1000);
    } catch (err) {
      setAlert({ type: 'warning', message: err.response?.data?.message || 'Error starting project' });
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
        <h2 className="mb-4 text-center text-success">My Projects</h2>

        {projects.length > 0 ? (
          <div className="row">
            {projects.map((project) => (
              <div key={project.id} className="col-md-4 mb-4">
                <div className="card shadow-sm h-100 border-0">
                  <div className="card-body">
                    <h5 className="card-title text-dark">{project.project_name}</h5>
                    <p className="card-text text-muted">
                      <strong>Description:</strong> {truncateWords(project.description, 15)} <br />
                      <strong>Client Name:</strong> {project.client_name} <br />
                      <strong>Client Details:</strong> {truncateWords(project.client_detail, 15)} <br />
                      <strong>Start Date:</strong> {project.startdate} <br />
                      <strong>End Date:</strong> {project.enddate}
                    </p>
                  </div>
                  <div className="card-footer bg-white border-0 d-flex justify-content-around">
                    {project.status === 'not_started' && (
                      <button
                        type="button"
                        onClick={() => handleStartProject(project.id)}
                        className="btn btn-sm btn-warning"
                      >
                        start
                      </button>
                    )}
                    {project.status === 'in_progress' && (
                      <Link to="/tl/project-update" className="btn btn-sm btn-danger">
                        submit
                      </Link>
                    )}
                    {project.status === 'completed' && (
                      <button type="button" className="btn btn-sm btn-info" disabled>
                        completed
                      </button>
                    )}
                    {project.requirement && (
                      <a
                        href={`${MEDIA_BASE_URL}${project.requirement}`}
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
            <i className="fas fa-folder-open"></i> No projects assigned yet.
          </div>
        )}
      </div>
    </>
  );
}