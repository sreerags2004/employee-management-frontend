import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { MEDIA_BASE_URL } from '../../api/axiosClient';

export default function ViewDevProgressPage() {
  const [progresses, setProgresses] = useState([]);
  const [alert, setAlert] = useState(null);

  const loadProgress = () => {
    api.get('/app/viewdevprogress')
      .then((res) => setProgresses(res.data.progresses || []))
      .catch(() => {});
  };

  useEffect(() => {
    loadProgress();
  }, []);

  const handleDelete = async (progressId) => {
    if (!window.confirm('are you sure you want to delete ')) return;
    setAlert(null);
    try {
      const res = await api.delete(`/app/deleteprogress/${progressId}`);
      setAlert({ type: 'success', message: res.data.message });
      loadProgress();
    } catch (err) {
      setAlert({ type: 'warning', message: err.response?.data?.message || 'Error deleting progress' });
    }
  };

  return (
    <>
      <style>{`
        .dev-prog-list-container {
          background: #111;
          border-radius: 15px;
          box-shadow: 0px 0px 15px rgba(50, 205, 50, 0.2);
          padding: 20px;
          margin-top: 30px;
          color: #32cd32;
        }
        .dev-prog-list-table {
          color: #32cd32;
          background-color: #000;
          border: 1px solid #32cd32;
        }
        .dev-prog-list-table thead {
          background-color: #111;
          color: #32cd32;
        }
        .dev-prog-list-table td, .dev-prog-list-table th {
          border: 1px solid #32cd32;
          vertical-align: middle;
        }
        .status-badge {
          padding: 5px 10px;
          border-radius: 8px;
          font-weight: 600;
        }
        .status-in_progress { background-color: #0066ff; color: #fff; }
        .status-delayed { background-color: #ffc107; color: #000; }
        .status-blocked { background-color: #dc3545; color: #fff; }
        .status-completed { background-color: #28a745; color: #fff; }
      `}</style>

      {alert && (
        <div className={`alert alert-${alert.type === 'warning' ? 'danger' : 'success'} alert-dismissible text-center`} role="alert">
          <h2 style={{ textAlign: 'center' }}>{alert.message}</h2>
          <button type="button" className="close" onClick={() => setAlert(null)}>&times;</button>
        </div>
      )}

      <div className="container">
        <div className="dev-prog-list-container">
          <h2 className="text-center mb-4">My Submitted Progress</h2>

          {progresses.length > 0 ? (
            <div className="table-responsive">
              <table className="table text-center align-middle dev-prog-list-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Module</th>
                    <th>Project</th>
                    <th>Date</th>
                    <th>Description</th>
                    <th>File</th>
                    <th>Status</th>
                    <th colSpan="2">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {progresses.map((progress, index) => (
                    <tr key={progress.id}>
                      <td>{index + 1}</td>
                      <td>{progress.module_name}</td>
                      <td>{progress.project_name}</td>
                      <td>{progress.submit_date}</td>
                      <td>{progress.submit_description}</td>
                      <td>
                        {progress.submit_progress ? (
                          <a
                            href={`${MEDIA_BASE_URL}${progress.submit_progress}`}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-sm btn-outline-success"
                          >
                            View
                          </a>
                        ) : (
                          'No File'
                        )}
                      </td>
                      <td>
                        <span className={`status-badge status-${progress.status}`}>
                          {progress.status}
                        </span>
                      </td>
                      <td colSpan="2" className="d-flex justify-content-center">
                        <Link to={`/dev/edit-progress/${progress.id}`} className="btn btn-primary">
                          edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(progress.id)}
                          className="btn btn-danger ml-3"
                        >
                          delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-center text-muted">No progress submissions yet.</p>
          )}
        </div>
      </div>
    </>
  );
}