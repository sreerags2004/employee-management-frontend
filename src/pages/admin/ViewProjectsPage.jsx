import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { MEDIA_BASE_URL } from '../../api/axiosClient';

export default function ViewProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [alert, setAlert] = useState(null);

  const loadProjects = () => {
    api.get('/app/viewprojects')
      .then((res) => setProjects(res.data.projects || []))
      .catch(() => {});
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleDelete = async (projectId) => {
    if (!window.confirm('are you sure you want to delete ')) return;
    setAlert(null);
    try {
      const res = await api.delete(`/projects/deleteproject/${projectId}`);
      setAlert({ type: 'warning', message: res.data.message });
      loadProjects();
    } catch (err) {
      setAlert({ type: 'warning', message: err.response?.data?.message || 'Delete failed' });
    }
  };

  const truncateWords = (str, count) => {
    if (!str) return '';
    const words = str.split(/\s+/);
    return words.length > count ? words.slice(0, count).join(' ') + '...' : str;
  };

  const getStatusLabel = (status) => {
    if (status === 'not_started') return 'Not Started';
    if (status === 'in_progress') return 'In Progress';
    if (status === 'completed') return 'Completed';
    return status;
  };

  return (
    <>
      <style>{`
        .view-prj-fluid {
          margin-top: 30px;
          width: 100%;
        }
        .view-prj-heading {
          color: #74ff4d;
          font-weight: 600;
        }
        .view-prj-table {
          background: #111;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 16px rgba(0, 255, 0, 0.15);
          color: #e0ffe0;
        }
        .view-prj-table th {
          background: #003300;
          color: #74ff4d;
          text-align: center;
          white-space: nowrap;
          font-weight: 600;
        }
        .view-prj-table td {
          text-align: center;
          vertical-align: middle;
          word-wrap: break-word;
        }
        .view-prj-table tbody tr:hover {
          background-color: #002200;
        }
        .prj-status-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 110px;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 0.85rem;
          text-transform: capitalize;
          text-align: center;
          box-shadow: 0 2px 6px rgba(0,0,0,0.3);
        }
        .not_started { background: #f0ad4e; color: white; }
        .in_progress { background: #0dcaf0; color: white; }
        .completed { background: #198754; color: white; }
        .btn-neon-primary {
          background-color: #009933;
          border-color: #00cc44;
          color: #fff;
          transition: all 0.2s ease;
        }
        .btn-neon-primary:hover {
          background-color: #00cc44;
          border-color: #00ff55;
          transform: translateY(-2px);
          color: #fff;
        }
        .btn-neon-danger {
          background-color: #b30000;
          border-color: #ff1a1a;
          color: #fff;
          transition: all 0.2s ease;
        }
        .btn-neon-danger:hover {
          background-color: #ff1a1a;
          border-color: #ff4d4d;
          transform: translateY(-2px);
          color: #fff;
        }
      `}</style>

      {alert && (
        <div className={`alert alert-${alert.type === 'warning' ? 'danger' : 'success'} alert-dismissible text-center`} role="alert">
          <h2 style={{ textAlign: 'center' }}>{alert.message}</h2>
          <button type="button" className="close" onClick={() => setAlert(null)}>&times;</button>
        </div>
      )}

      <div className="container-fluid view-prj-fluid">
        <h2 className="mb-4 text-center view-prj-heading">All Projects</h2>
        <div className="table-responsive">
          <table className="table table-borderless view-prj-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Project Name</th>
                <th>Description</th>
                <th>Requirement File</th>
                <th>Team Lead</th>
                <th>Client Name</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Status</th>
                <th>action</th>
              </tr>
            </thead>
            <tbody>
              {projects.length > 0 ? (
                projects.map((project, index) => (
                  <tr key={project.id}>
                    <td>{index + 1}</td>
                    <td>{project.project_name}</td>
                    <td>{truncateWords(project.description, 15)}</td>
                    <td>
                      {project.requirement ? (
                        <a
                          href={`${MEDIA_BASE_URL}${project.requirement}`}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-sm btn-neon-primary"
                        >
                          View
                        </a>
                      ) : (
                        'No File'
                      )}
                    </td>
                    <td>{project.teamlead_name || 'not assigned'}</td>
                    <td>{project.client_name}</td>
                    <td>{project.startdate}</td>
                    <td>{project.enddate}</td>
                    <td>
                      <span className={`prj-status-badge ${project.status}`}>
                        {getStatusLabel(project.status)}
                      </span>
                    </td>
                    <td colSpan="2" className="d-flex justify-content-center">
                      <Link to={`/admin/edit-project/${project.id}`} className="btn btn-neon-primary">
                        edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(project.id)}
                        className="btn btn-neon-danger ml-3"
                      >
                        delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="10" className="text-center text-muted">No projects assigned yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}