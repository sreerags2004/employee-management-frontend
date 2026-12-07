import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axiosClient';

export default function ViewEmployeesPage() {
  const [users, setUsers] = useState([]);
  const [alert, setAlert] = useState(null);

  const loadEmployees = () => {
    api.get('/app/viewemployees')
      .then((res) => setUsers(res.data.users || []))
      .catch(() => {});
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleRoleChange = async (action, userId) => {
    setAlert(null);
    try {
      const res = await api.post(`/users/${action}/${userId}`);
      setAlert({ type: 'success', message: res.data.message });
      loadEmployees();
    } catch (err) {
      setAlert({ type: 'warning', message: err.response?.data?.message || 'Action failed' });
    }
  };

  const handleDelete = async (userId, userName) => {
    if (!window.confirm(`are you sure you want to delete ${userName}`)) return;
    setAlert(null);
    try {
      const res = await api.delete(`/users/deleteuser/${userId}`);
      setAlert({ type: 'success', message: res.data.message });
      loadEmployees();
    } catch (err) {
      setAlert({ type: 'warning', message: err.response?.data?.message || 'Delete failed' });
    }
  };

  return (
    <>
      <style>{`
        .emp-container {
          max-width: 100%;
          margin: 0 auto 500px auto;
          padding: 30px;
          border-radius: 12px;
          min-height: 600px;
        }
        .emp-container h1 {
          text-align: center;
          margin-bottom: 30px;
          font-size: 28px;
          color: #333;
        }
        .emp-table th, .emp-table td {
          padding: 12px 15px;
        }
        .emp-table th {
          background-color: #094c00;
          color: #fff;
          font-weight: 600;
        }
        #first {
          border-bottom-left-radius: 5px;
          border-top-left-radius: 5px;
        }
        #last {
          border-bottom-right-radius: 5px;
          border-top-right-radius: 5px;
        }
      `}</style>

      {alert && (
        <div className={`alert alert-${alert.type === 'warning' ? 'danger' : 'success'} alert-dismissible text-center`} role="alert">
          <h2 style={{ textAlign: 'center' }}>{alert.message}</h2>
          <button type="button" className="close" onClick={() => setAlert(null)}>&times;</button>
        </div>
      )}

      <div className="emp-container">
        <h1>Details of Users</h1>
        <div className="table-responsive-sm">
          <table className="table text-center emp-table">
            <thead>
              <tr>
                <th id="first">#</th>
                <th>User Name</th>
                <th>Role</th>
                <th>E-mail</th>
                <th>Contact Number</th>
                <th>Department</th>
                <th>Promote</th>
                <th id="last" colSpan="2">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={user.id}>
                  <td>{index + 1}</td>
                  <td>{user.name}</td>
                  <td>{user.role}</td>
                  <td>{user.email}</td>
                  <td>{user.phonenumber}</td>
                  <td>{user.department}</td>
                  <td>
                    {user.role === 'Team Lead' && (
                      <button
                        type="button"
                        onClick={() => handleRoleChange('demote', user.id)}
                        className="btn btn-warning"
                      >
                        Demote to Dev
                      </button>
                    )}
                    {user.role === 'Developer' && (
                      <button
                        type="button"
                        onClick={() => handleRoleChange('promote', user.id)}
                        className="btn btn-success"
                      >
                        Promote to TL
                      </button>
                    )}
                  </td>
                  <td>
                    <Link to={`/admin/user-edit/${user.id}`} className="btn btn-danger">
                      Edit
                    </Link>
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => handleDelete(user.id, user.name)}
                      className="btn btn-danger"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="text-center">
          <Link to="/admin/user-add" className="btn btn-primary w-100 mx-auto mt-3">
            Add user
          </Link>
        </div>
      </div>
    </>
  );
}