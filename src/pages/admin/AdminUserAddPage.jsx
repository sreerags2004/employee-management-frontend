import { useEffect, useState } from 'react';
import api from '../../api/axiosClient';

export default function AdminUserAddPage() {
  const [departments, setDepartments] = useState([]);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phonenumber: '',
    username: '',
    user_type: '',
    department: '',
    course: '',
    address: '',
  });
  const [certification, setCertification] = useState(null);
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    api.get('/app/adminuseradd')
      .then((res) => setDepartments(res.data.departments || []))
      .catch(() => {});
  }, []);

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

    const payload = new FormData();
    payload.append('first_name', formData.first_name);
    payload.append('last_name', formData.last_name);
    payload.append('email', formData.email);
    payload.append('phonenumber', formData.phonenumber);
    payload.append('username', formData.username);
    payload.append('user_type', formData.user_type);
    payload.append('department', formData.department);
    payload.append('address', formData.address);
    if (formData.user_type === '3') {
      payload.append('course', formData.course);
      if (certification) payload.append('certification', certification);
    }

    try {
      const res = await api.post('/users/devsignin', payload);
      setAlert({ type: 'success', message: res.data.message });
    } catch (err) {
      const msg = err.response?.data?.message || 'Error creating user';
      setAlert({ type: 'danger', message: msg });
    }
  };

  return (
    <>
      <style>{`
        .admin-add-signup {
          background: linear-gradient(135deg, #d8ffd8 0%, #daecff 100%);
          box-shadow: 0 0 17px rgba(3, 30, 235, 0.1);
          border-radius: 20px;
          padding: 20px;
        }
      `}</style>

      <br />
      {alert && (
        <div className={`alert alert-${alert.type} alert-dismissible text-center`} role="alert">
          <h2 style={{ textAlign: 'center' }}>{alert.message}</h2>
          <button type="button" className="close" onClick={() => setAlert(null)}>&times;</button>
        </div>
      )}

      <div className="container-fluid">
        <div className="row justify-content-center">
          <div className="col col-lg-6">
            <div className="mt-5 admin-add-signup">
              <br />
              <h1 style={{ textAlign: 'center' }}>Signup</h1>
              <br />
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <input
                    type="text"
                    className="form-control mb-3"
                    required
                    placeholder="Enter First Name"
                    value={formData.first_name}
                    onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                  />
                  <input
                    type="text"
                    className="form-control mb-3"
                    required
                    placeholder="Enter Lst Name"
                    value={formData.last_name}
                    onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                  />
                  <input
                    type="email"
                    className="form-control mb-3"
                    required
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                  <input
                    type="text"
                    className="form-control mb-3"
                    required
                    placeholder="Enter Phone number"
                    value={formData.phonenumber}
                    onChange={(e) => setFormData({ ...formData, phonenumber: e.target.value })}
                  />
                  <input
                    type="text"
                    className="form-control mb-3"
                    required
                    placeholder="Enter Username"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  />
                  <select
                    className="form-control mb-3"
                    required
                    value={formData.user_type}
                    onChange={(e) => setFormData({ ...formData, user_type: e.target.value })}
                  >
                    <option value="">Select Role</option>
                    <option value="3">Developer</option>
                    <option value="2">Team Lead</option>
                  </select>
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
                  {formData.user_type === '3' && (
                    <div>
                      <input
                        type="text"
                        className="form-control mb-3"
                        placeholder="Course Completed"
                        value={formData.course}
                        onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                      />
                      <label>Upload Certification (optional):</label>
                      <input
                        type="file"
                        className="form-control mb-3"
                        onChange={(e) => setCertification(e.target.files[0] || null)}
                      />
                    </div>
                  )}
                  <textarea
                    className="form-control mb-3"
                    placeholder="Enter Address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  ></textarea>
                </div>
                <button className="btn btn-primary mt-3 btn-block">Register</button>
                <br />
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}