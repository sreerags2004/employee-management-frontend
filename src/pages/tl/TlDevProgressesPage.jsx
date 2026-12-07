import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { MEDIA_BASE_URL } from '../../api/axiosClient';

export default function DevSigninPage() {
  const [departments, setDepartments] = useState([]);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    username: '',
    email: '',
    pwd: '',
    cpwd: '',
    phonenumber: '',
    department: '',
    course: '',
    address: 'nothing',
  });
  const [certification, setCertification] = useState(null);
  const [alert, setAlert] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/app/devlopsignin')
      .then((res) => setDepartments(res.data.departments || []))
      .catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    const payload = new FormData();
    payload.append('first_name', formData.first_name);
    payload.append('last_name', formData.last_name);
    payload.append('username', formData.username);
    payload.append('email', formData.email);
    payload.append('phonenumber', formData.phonenumber);
    payload.append('department', formData.department);
    payload.append('course', formData.course);
    payload.append('address', formData.address);
    payload.append('user_type', '3');
    if (certification) payload.append('certification', certification);

    try {
      const res = await api.post('/users/devsignin', payload);
      setAlert({ type: 'success', message: res.data.message });
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setAlert({ type: 'warning', message: err.response?.data?.message || 'Registration failed' });
    }
  };

  return (
    <>
      <style>{`
        .dev-signup-container {
          background: linear-gradient(135deg, #e8f0fe 0%, #f1f8e9 100%);
          padding: 40px;
          border-radius: 15px;
          box-shadow: 0 0 15px rgba(0,0,0,0.2);
          margin-top: 80px;
        }
      `}</style>

      <div className="container">
        {alert && (
          <div className={`alert alert-${alert.type === 'warning' ? 'danger' : 'success'} alert-dismissible text-center`} role="alert">
            <h2 style={{ textAlign: 'center' }}>{alert.message}</h2>
            <button type="button" className="close" onClick={() => setAlert(null)}>&times;</button>
          </div>
        )}

        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="dev-signup-container">
              <h2 className="text-center mb-4">Developer Signup</h2>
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
                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="Phone Number"
                  required
                  value={formData.phonenumber}
                  onChange={(e) => setFormData({ ...formData, phonenumber: e.target.value })}
                />

                <select
                  className="form-control mb-3"
                  required
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                >
                  <option value="">Select Department</option>
                  {departments.map((dept) => (
                    <option key={dept.id} value={dept.id}>{dept.dpt_name}</option>
                  ))}
                </select>

                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="Course Completed"
                  value={formData.course}
                  onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                />
                <label>Upload Certification:</label>
                <input
                  type="file"
                  className="form-control mb-3"
                  onChange={(e) => setCertification(e.target.files[0] || null)}
                />

                <button className="btn btn-success btn-block">Create Developer</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}