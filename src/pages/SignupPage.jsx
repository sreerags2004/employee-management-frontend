import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axiosClient';

export default function SignupPage() {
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
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/app/signuppage')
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
      window.alert('Enter a 10 Digit phone number');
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
      if (certification) {
        payload.append('certification', certification);
      }
    }

    try {
      const res = await api.post('/users/devsignin', payload);
      setAlert({ type: 'success', message: res.data.message });
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed';
      setAlert({ type: 'danger', message: msg });
    }
  };

  return (
    <>
      <style>{`
        .signup-outer {
          margin-bottom: 2%;
          background: linear-gradient(135deg, rgba(0, 0, 0, 0.9) 0%, rgba(0, 255, 110, 0.2) 100%);
        }
        .signup-card {
          background-color: rgba(20, 20, 20, 0.8);
          box-shadow: 0 0 20px rgba(0, 255, 110, 0.2);
          border-radius: 20px;
          padding: 20px;
          color: white;
        }
        .signup-input {
          border-radius: 5px;
          background-color: rgba(255, 255, 255, 0.1) !important;
          border: 1px solid rgba(0, 255, 110, 0.5) !important;
          color: white !important;
        }
        .signup-input option {
          background-color: #141414;
          color: white;
        }
        .signup-input::placeholder {
          color: rgba(200, 200, 200, 0.7);
        }
        .signup-label {
          color: rgb(0, 255, 110);
          font-weight: 500;
        }
        .signup-btn-primary {
          background-color: rgb(0, 255, 110);
          border: none;
          color: black;
          font-weight: 600;
        }
        .signup-btn-primary:hover {
          background-color: rgb(0, 200, 90);
          color: white;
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
            <div className="container mt-5 signup-outer signup-card">
              <br />
              <h1 style={{ textAlign: 'center' }}>Signup</h1>
              <br />
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="signup-label">First Name</label>
                  <input
                    type="text"
                    className="form-control mb-3 signup-input"
                    required
                    placeholder="Enter First Name"
                    value={formData.first_name}
                    onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                  />

                  <label className="signup-label">Last Name</label>
                  <input
                    type="text"
                    className="form-control mb-3 signup-input"
                    required
                    placeholder="Enter Last Name"
                    value={formData.last_name}
                    onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                  />

                  <label className="signup-label">Email</label>
                  <input
                    type="email"
                    className="form-control mb-3 signup-input"
                    required
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />

                  <label className="signup-label">Phone Number</label>
                  <input
                    type="text"
                    className="form-control mb-3 signup-input"
                    required
                    placeholder="Enter Phone number"
                    value={formData.phonenumber}
                    onChange={(e) => setFormData({ ...formData, phonenumber: e.target.value })}
                  />

                  <label className="signup-label">Username</label>
                  <input
                    type="text"
                    className="form-control mb-3 signup-input"
                    required
                    placeholder="Enter Username"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  />

                  <label className="signup-label">Role</label>
                  <select
                    className="form-control mb-3 signup-input"
                    required
                    value={formData.user_type}
                    onChange={(e) => setFormData({ ...formData, user_type: e.target.value })}
                  >
                    <option value="">Select Role</option>
                    <option value="3">Developer</option>
                    <option value="2">Team Lead</option>
                  </select>

                  <label className="signup-label">Department</label>
                  <select
                    className="form-control mb-3 signup-input"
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
                      <label className="signup-label">Course Completed</label>
                      <input
                        type="text"
                        className="form-control mb-3 signup-input"
                        placeholder="Course Completed"
                        value={formData.course}
                        onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                      />

                      <label className="signup-label">Upload Certification (optional):</label>
                      <input
                        type="file"
                        className="form-control mb-3 signup-input"
                        onChange={(e) => setCertification(e.target.files[0] || null)}
                      />
                    </div>
                  )}

                  <label className="signup-label">Address</label>
                  <textarea
                    className="form-control mb-3 signup-input"
                    placeholder="Enter Address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  ></textarea>
                </div>

                <button className="btn signup-btn-primary mt-3 btn-block">Register</button>
                <br />
                <div className="text-center">
                  <p>Already have an account? <Link to="/login" style={{ color: 'blue' }}>Login</Link></p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}