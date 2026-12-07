import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { MEDIA_BASE_URL } from '../../api/axiosClient';

export default function AdminTlProgressesPage() {
  const [data, setData] = useState({
    teamleads: [],
    projects: [],
    statuses: [],
    progresses: [],
  });
  const [filters, setFilters] = useState({
    teamlead: '',
    project: '',
    status: '',
    submitted: '',
    submit_date: '',
  });

  useEffect(() => {
    const params = {};
    Object.entries(filters).forEach(([k, v]) => {
      if (v) params[k] = v;
    });
    api.get('/app/admintlprogresses', { params })
      .then((res) => setData(res.data))
      .catch(() => {});
  }, [filters]);

  return (
    <>
      <style>{`
        .prog-table {
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        }
        .prog-table thead th {
          background: linear-gradient(135deg, #28a745, #218838);
          color: #fff;
          vertical-align: middle;
          text-align: center;
        }
        .prog-table tbody td {
          vertical-align: middle;
          text-align: center;
          font-size: 0.95rem;
          color: #f8f9fa;
          background-color: #343a40;
          transition: background 0.3s, transform 0.2s;
        }
        .prog-select, .prog-date {
          border-radius: 8px;
          padding: 5px 10px;
          background-color: #212529;
          color: #fff;
          border: 1px solid #28a745;
        }
        .prog-heading {
          font-weight: 700;
          color: #000000;
        }
      `}</style>

      <div className="container-fluid mt-5">
        <div className="p-4">
          <h2 className="mb-4 text-center prog-heading">Team Lead Progresses</h2>
          <div className="table-responsive">
            <table className="table table-borderless align-middle text-center prog-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>
                    <select
                      className="prog-select"
                      value={filters.teamlead}
                      onChange={(e) => setFilters({ ...filters, teamlead: e.target.value })}
                    >
                      <option value="">-- Team Lead --</option>
                      {data.teamleads.map((tl) => (
                        <option key={tl.id} value={tl.user_id}>{tl.username}</option>
                      ))}
                    </select>
                  </th>
                  <th>
                    <select
                      className="prog-select"
                      value={filters.project}
                      onChange={(e) => setFilters({ ...filters, project: e.target.value })}
                    >
                      <option value="">-- Project --</option>
                      {data.projects.map((prj) => (
                        <option key={prj.id} value={prj.id}>{prj.project_name}</option>
                      ))}
                    </select>
                  </th>
                  <th>
                    <select
                      className="prog-select"
                      value={filters.status}
                      onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                    >
                      <option value="">-- Status --</option>
                      {data.statuses.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </th>
                  <th>
                    <select
                      className="prog-select"
                      value={filters.submitted}
                      onChange={(e) => setFilters({ ...filters, submitted: e.target.value })}
                    >
                      <option value="">-- Submitted File --</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </select>
                  </th>
                  <th>
                    <input
                      type="date"
                      className="form-control prog-date"
                      value={filters.submit_date}
                      onChange={(e) => setFilters({ ...filters, submit_date: e.target.value })}
                    />
                  </th>
                  <th>action</th>
                </tr>
              </thead>
              <tbody>
                {data.progresses.length > 0 ? (
                  data.progresses.map((progress, index) => (
                    <tr key={progress.id}>
                      <td>{index + 1}</td>
                      <td>{progress.username}</td>
                      <td>{progress.project_name}</td>
                      <td>{progress.status}</td>
                      <td>
                        {progress.submit_progress ? (
                          <a
                            href={`${MEDIA_BASE_URL}${progress.submit_progress}`}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-sm btn-outline-success"
                          >
                            Download
                          </a>
                        ) : (
                          '-'
                        )}
                      </td>
                      <td>{progress.submit_date}</td>
                      <td className="d-flex justify-content-center">
                        <Link to="/admin/change-project-status" className="btn btn-primary">
                          change status
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-muted">No progresses found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}