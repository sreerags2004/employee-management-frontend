import { useEffect, useState } from 'react';
import api, { MEDIA_BASE_URL } from '../../api/axiosClient';

export default function TlProgressPage() {
  const [progresses, setProgresses] = useState([]);

  useEffect(() => {
    api.get('/app/tlprogress')
      .then((res) => setProgresses(res.data.progresses || []))
      .catch(() => {});
  }, []);

  return (
    <div className="container my-5">
      <h2 className="text-center text-success mb-4">My Progress</h2>
      <div className="table-responsive">
        <table className="table table-striped table-bordered text-center align-middle bg-white">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Project</th>
              <th>Status</th>
              <th>Remarks</th>
              <th>File</th>
              <th>Updated On</th>
            </tr>
          </thead>
          <tbody>
            {progresses.length > 0 ? (
              progresses.map((progress, index) => (
                <tr key={progress.id}>
                  <td>{index + 1}</td>
                  <td>{progress.project_name}</td>
                  <td>
                    {progress.status === 'completed' ? (
                      <span className="badge bg-success text-white">Completed</span>
                    ) : progress.status === 'in_progress' ? (
                      <span className="badge bg-warning text-dark">In Progress</span>
                    ) : progress.status === 'blocked' ? (
                      <span className="badge bg-danger text-white">Blocked</span>
                    ) : progress.status === 'delayed' ? (
                      <span className="badge bg-primary text-white">Delayed</span>
                    ) : (
                      <span className="badge bg-secondary text-white">Not Started</span>
                    )}
                  </td>
                  <td>{progress.submit_description}</td>
                  <td>
                    {progress.submit_progress ? (
                      <a
                        href={`${MEDIA_BASE_URL}${progress.submit_progress}`}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-sm btn-outline-dark"
                      >
                        Download
                      </a>
                    ) : (
                      '-'
                    )}
                  </td>
                  <td>{progress.submit_date}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-muted">No progress records found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}