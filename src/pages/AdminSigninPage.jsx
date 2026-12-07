import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosClient';

export default function AdminSigninPage() {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    username: '',
    email: '',
    pwd: '',
    cpwd: '',
  });
  const [alert, setAlert] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    if (formData.pwd !== formData.cpwd) {
      setAlert({ type: 'warning', message: 'Passwords Missmatch' });
      return;
    }
    try {
      const res = await api.get('/users/signin');
      setAlert({ type: 'success', message: res.data.message });
      if (res.data.redirect_to === 'adminsignin') {
        navigate('/admin-signin');
      }
    } catch (err) {
      setAlert({ type: 'warning', message: err.response?.data?.message || 'Error' });
    }
  };

  return (
    <>
      <style>{`
        .admin-signup-container {
          background: linear-gradient(135deg, #d8ffd8 0%, #daecff 100%);
          padding: 40px;
          border-radius: 15px;
          box-shadow: 0 0 15px rgba(0,0,0,0.2);
          margin-top: 80px;
        }
      `}</style>

      {alert && (
        <div className={`alert alert-${alert.type === 'warning' ? 'danger' : 'success'} alert-dismissible text-center`} role="alert">
          <h2 style={{ textAlign: 'center' }}>{alert.message}</h2>
          <button type="button" className="close" onClick={() => setAlert(null)}>&times;</button>
        </div>
      )}

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="admin-signup-container">
              <h2 className="text-center mb-4">Admin Signup</h2>
              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="First Name"
                  required
                  value={formData.first_name}
                  onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                />
                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="Last Name"
                  required
                  value={formData.last_name}
                  onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                />
                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="Username"
                  required
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                />
                <input
                  type="email"
                  className="form-control mb-3"
                  placeholder="Email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
                <input
                  type="password"
                  className="form-control mb-3"
                  placeholder="Password"
                  required
                  value={formData.pwd}
                  onChange={(e) => setFormData({ ...formData, pwd: e.target.value })}
                />
                <input
                  type="password"
                  className="form-control mb-3"
                  placeholder="Confirm Password"
                  required
                  value={formData.cpwd}
                  onChange={(e) => setFormData({ ...formData, cpwd: e.target.value })}
                />
                <button className="btn btn-primary btn-block">Create Admin</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}