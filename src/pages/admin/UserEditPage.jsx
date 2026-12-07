import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../../api/axiosClient';

export default function UserEditPage() {
  const { id } = useParams();
  const [departments, setDepartments] = useState([]);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    username: '',
    email: '',
    department: '',
    address: '',
    phonenumber: '',
  });
  const [alert, setAlert] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/users/useredit/${id}`)
      .then((res) => {
        const { user, departments: depts } = res.data;
        setDepartments(depts || []);
        setFormData({
          first_name: user.first_name || '',
          last_name: user.last_name || '',
          username: user.username || '',
          email: user.email || '',
          department: user.department_id ? String(user.department_id) : '',
          address: user.address || '',
          phonenumber: user.phone_number || '',
        });
      })
      .catch(() => {});
  }, [id]);

  const validate = () => {
    const phvalid = /^\d{10}$/;
    const mailvalid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+\.[A-Za-z]{2,}(?:\.[A-Za-z]{2,})*$/;
    if (!mailvalid.test(formData.email)) {
      window.alert('Enter a Valid Email');
      return false;
    }
    if (!phvalid.test(formData.phonenumber)) {
      window.alert('enter a 10 Digit phone number');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    if (!validate()) return;

    try {
      const res = await api.post(`/users/useredit/${id}`, {
        first_name: formData.first_name,
        last_name: formData.last_name,
        username: formData.username,
        email: formData.email,
        department: formData.department ? Number(formData.department) : null,
        address: formData.address,
        phonenumber: formData.phonenumber,
      });
      setAlert({ type: 'success', message: res.data.message });
      if (res.data.redirect_to === 'viewemployees') {
        setTimeout(() => navigate('/admin/employees'), 1000);
      }
    } catch (err) {
      setAlert({ type: 'warning', message: err.response?.data?.message || 'Error editing user' });
    }
  };

  return (
    <>
      <style>{`
        .admin-user-edit-container {
          max-width: 650px;
          margin: 50px auto;
          background: #fff;
          border-radius: 15px;
          padding: 30px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.1);
        }
        .admin-user-edit-container h2 {
          font-weight: 700;
          text-align: center;
          margin-bottom: 25px;
          color: #00796b;
        }
        .admin-user-edit-container label {
          font-weight: 600;
          margin-top: 10px;
        }
        .btn-save {
          background: #00796b;
          color: #fff;
          font-weight: 600;
          border-radius: 30px;
          padding: 10px 25px;
          transition: all 0.3s ease-in-out;
        }
        .btn-save:hover {
          background: #004d40;
          transform: scale(1.05);
          color: #fff;
        }
        .btn-back {
          background: #b0bec5;
          color: #000;
          font-weight: 600;
          border-radius: 30px;
          padding: 10px 25px;
          margin-left: 10px;
        }
        .btn-back:hover {
          background: #90a4ae;
        }
      `}</style>

      {alert && (
        <div className={`alert alert-${alert.type === 'warning' ? 'danger' : 'success'} alert-dismissible text-center`} role="alert">
          <h2 style={{ textAlign: 'center' }}>{alert.message}</h2>
          <button type="button" className="close" onClick={() => setAlert(null)}>&times;</button>
        </div>
      )}

      <div className="admin-user-edit-container">
        <h2>✏️ Edit User</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>First Name</label>
            <input
              type="text"
              className="form-control"
              required
              value={formData.first_name}
              onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Last Name</label>
            <input
              type="text"
              className="form-control"
              required
              value={formData.last_name}
              onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              className="form-control"
              required
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              className="form-control"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="form-group">
            <select
              className="form-control mb-3"
              required
              value={formData.department}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
            >
              <option value="">-- Select Department --</option>
              {departments.map((dept) => (
                <option key={dept.id} value={dept.id}>{dept.dpt_name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              className="form-control"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="text"
              className="form-control"
              value={formData.phonenumber}
              onChange={(e) => setFormData({ ...formData, phonenumber: e.target.value })}
            />
          </div>

          <div className="d-flex justify-content-center mt-4">
            <button type="submit" className="btn btn-save">💾 Save Changes</button>
            <Link to="/admin/employees" className="btn btn-back">⬅ Back</Link>
          </div>
        </form>
      </div>
    </>
  );
}