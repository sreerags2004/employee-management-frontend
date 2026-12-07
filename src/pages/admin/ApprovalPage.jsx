import { useEffect, useState } from 'react';
import api from '../../api/axiosClient';

export default function ApprovalPage() {
  const [users, setUsers] = useState([]);
  const [alert, setAlert] = useState(null);

  const fetchUsers = () => {
    api.get('/app/approvals')
      .then((res) => setUsers(res.data.users || []))
      .catch(() => {});
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAction = async (action, userId) => {
    setAlert(null);
    try {
      const res = await api.post(`/users/${action}/${userId}`);
      setAlert({ type: 'success', message: res.data.message });
      fetchUsers();
    } catch (err) {
      setAlert({ type: 'warning', message: err.response?.data?.message || 'Action failed' });
    }
  };

  return (
    <>
      <style>{`
        .approval-page-wrap {
          min-height: 85vh;
          background: linear-gradient(135deg, #ffffff 0%, hsl(139, 100%, 84%) 100%);
          padding-top: 20px;
        }
        .approval-table {
          border-collapse: collapse;
          width: 100%;
          border: none;
          outline: none;
        }
        .approval-table th {
          background-color: rgb(127, 255, 150);
          border: none;
        }
        .approval-table td {
          padding: 1%;
          border: none;
          border-bottom: 1px solid #ccc;
        }
      `}</style>

      <div className="approval-page-wrap text-center">
        {alert && (
          <div className={`alert alert-${alert.type === 'warning' ? 'danger' : 'success'} alert-dismissible text-center`} role="alert">
            <h2 style={{ textAlign: 'center' }}>{alert.message}</h2>
            <button type="button" className="close" onClick={() => setAlert(null)}>&times;</button>
          </div>
        )}

        <h2>Approve Disapprove</h2>
        <div className="container-fluid" style={{ overflowX: 'auto' }}>
          <div className="table-responsive">
            <table className="table table-bordered text-center approval-table">
              <thead>
                <tr>
                  <th>Role</th>
                  <th>Department</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td>
                      {u.user_type === 2 ? 'Team Lead' : u.user_type === 3 ? 'Developer' : ''}
                    </td>
                    <td>{u.department_name}</td>
                    <td>{u.first_name} {u.last_name}</td>
                    <td>{u.email}</td>
                    <td>
                      {u.status === 0 ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleAction('approve', u.id)}
                            className="btn btn-info btn-sm mr-1"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAction('disapprove', u.id)}
                            className="btn btn-danger btn-sm"
                          >
                            Disapprove
                          </button>
                        </>
                      ) : u.status === 1 ? (
                        <button type="button" className="btn btn-success btn-sm" disabled>
                          Approved
                        </button>
                      ) : u.status === 2 ? (
                        <button type="button" className="btn btn-danger btn-sm" disabled>
                          Disapproved
                        </button>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}