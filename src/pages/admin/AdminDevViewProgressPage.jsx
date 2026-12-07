import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api, { MEDIA_BASE_URL } from '../../api/axiosClient';

export default function AdminDevViewProgressPage() {
  const { id } = useParams();
  const [data, setData] = useState({ progresses: [], user: null });

  useEffect(() => {
    api.get(`/projects/admin_dev_view_progress/${id}`)
      .then((res) => setData(res.data))
      .catch(() => {});
  }, [id]);

  return (
    <>
      <style>{`
        .progress-container {
          background: #ffffff;
          border-radius: 12px;
          padding: 25px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .progress-title {
          font-weight: 600;
          color: #2c3e50;
        }
        .dev-view-table {
          border-radius: 10px;
          overflow: hidden;
        }
        .dev-view-table thead {
          background: #2c3e50;
          color: #fff;
        }
        .badge-status {
          padding: 6px 10px;
          border-radius: 8px;
          font-size: 0.85rem;
        }
        .badge-completed {
          background: #27ae60;
          color: white;
        }
        .badge-pending {
          background: #f39c12;
          color: white;
        }
        .badge-inprogress {
          background: #2980b9;
          color: white;
        }
      `}</style>

      <div className="container mt-4">
        <div className="progress-container">
          <h2 className="mb-4 progress-title">{data.user?.username} - Progress</h2>

          {data.progresses.length > 0 ? (
            <table className="table table-bordered table-striped table-hover dev-view-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Module</th>
                  <th>Status</th>
                  <th>Submitted File</th>
                  <th>Submitted On</th>
                </tr>
              </thead>
              <tbody>
                {data.progresses.map((progress, index) => (
                  <tr key={progress.id}>
                    <td>{index + 1}</td>
                    <td>{progress.module_name}</td>
                    <td>
                      {progress.status === 'completed' ? (
                        <span className="badge-status badge-completed">Completed</span>
                      ) : progress.status === 'inprogress' || progress.status === 'in_progress' ? (
                        <span className="badge-status badge-inprogress">In Progress</span>
                      ) : (
                        <span className="badge-status badge-pending">{progress.status}</span>
                      )}
                    </td>
                    <td>
                      {progress.submit_progress ? (
                        <a
                          href={`${MEDIA_BASE_URL}${progress.submit_progress}`}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-sm btn-outline-primary"
                        >
                          View File
                        </a>
                      ) : (
                        <span className="text-muted">No file submitted</span>
                      )}
                    </td>
                    <td>{progress.submit_date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="alert alert-info text-center" style={{ fontSize: '1.1rem', borderRadius: '10px' }}>
              🚫 No progress found for this developer.
            </div>
          )}
        </div>
      </div>
    </>
  );
}