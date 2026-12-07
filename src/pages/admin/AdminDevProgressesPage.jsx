import { useEffect, useState } from 'react';
import api, { MEDIA_BASE_URL } from '../../api/axiosClient';

export default function AdminDevProgressesPage() {
  const [data, setData] = useState({
    teamleads: [],
    projects: [],
    modules: [],
    statuses: [],
    progresses: [],
  });
  const [filters, setFilters] = useState({
    teamlead: '',
    project: '',
    module: '',
    status: '',
    submitted: '',
    submit_date: '',
  });

  useEffect(() => {
    const params = {};
    Object.entries(filters).forEach(([k, v]) => {
      if (v) params[k] = v;
    });
    api.get('/app/admindevprogresses', { params })
      .then((res) => setData(res.data))
      .catch(() => {});
  }, [filters]);

  return (
    <>
      <style>{`
        .dev-prog-table {
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        }
        .dev-prog-table thead th {
          background: linear-gradient(135deg, #28a745, #218838);
          color: #fff;
          vertical-align: middle;
          text-align: center;
        }
        .dev-prog-table tbody td {
          vertical-align: middle;
          text-align: center;
          font-size: 0.95rem;
          color: #f8f9fa;
          background-color: #343a40;
        }
        .dev-prog-select, .dev-prog-date {
          border-radius: 8px;
          padding: 5px 10px;
          background-color: #212529;
          color: #fff;
          border: 1px solid #28a745;
        }
      `}</style>

      <div className="container-fluid mt-4">
        <h2 className="mb-4 text-center font-weight-bold text-dark">Developer Progresses</h2>
        <div className="table-responsive">
          <table className="table table-bordered table-striped align-middle dev-prog-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Developer</th>
                <th>
                  Team Lead{' '}
                  <select
                    className="dev-prog-select"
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
                  Project{' '}
                  <select
                    className="dev-prog-select"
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
                  Module{' '}
                  <select
                    className="dev-prog-select"
                    value={filters.module}
                    onChange={(e) => setFilters({ ...filters, module: e.target.value })}
                  >
                    <option value="">-- Module --</option>
                    {data.modules.map((mod) => (
                      <option key={mod.id} value={mod.id}>{mod.module_name}</option>
                    ))}
                  </select>
                </th>
                <th>
                  Status{' '}
                  <select
                    className="dev-prog-select"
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
                  Submitted File{' '}
                  <select
                    className="dev-prog-select"
                    value={filters.submitted}
                    onChange={(e) => setFilters({ ...filters, submitted: e.target.value })}
                  >
                    <option value="">-- Submitted File --</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </th>
                <th>
                  Updated At{' '}
                  <input
                    type="date"
                    className="form-control dev-prog-date"
                    value={filters.submit_date}
                    onChange={(e) => setFilters({ ...filters, submit_date: e.target.value })}
                  />
                </th>
              </tr>
            </thead>
            <tbody>
              {data.progresses.length > 0 ? (
                data.progresses.map((progress, index) => {
                  const mod = data.modules.find((m) => m.id === progress.module_id);
                  const prj = mod ? data.projects.find((p) => p.id === mod.project_id) : null;
                  return (
                    <tr key={progress.id}>
                      <td>{index + 1}</td>
                      <td>{progress.username}</td>
                      <td>{prj?.teamlead_name || ''}</td>
                      <td>{prj?.project_name || ''}</td>
                      <td>{progress.module_name}</td>
                      <td>
                        <span
                          className={`badge ${
                            progress.status === 'completed'
                              ? 'bg-success'
                              : progress.status === 'in_progress'
                              ? 'bg-info'
                              : 'bg-warning'
                          }`}
                        >
                          {progress.status}
                        </span>
                      </td>
                      <td>
                        {progress.submit_progress ? (
                          <a
                            href={`${MEDIA_BASE_URL}${progress.submit_progress}`}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-sm btn-outline-primary"
                          >
                            View
                          </a>
                        ) : (
                          <span className="text-muted">No File</span>
                        )}
                      </td>
                      <td className="text-light">{progress.submit_date}</td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="8" className="text-center text-muted">No progresses found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}