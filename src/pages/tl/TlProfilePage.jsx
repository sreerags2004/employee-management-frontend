import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axiosClient';

export default function TlProfilePage() {
  const [tlId, setTlId] = useState(null);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    username: '',
    email: '',
    address: '',
    phonenumber: '',
  });
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    api.get('/app/tlprofile')
      .then((res) => {
        const { teamlead, user } = res.data;
        setTlId(teamlead.id);
        setFormData({
          first_name: user.first_name || '',
          last_name: user.last_name || '',
          username: user.username || '',
          email: user.email || '',
          address: teamlead.address || '',
          phonenumber: teamlead.phone_number || '',
        });
      })
      .catch(() => {});
  }, []);

  const validate = () => {
    const phvalid = /^\d{10}$/;
    const mailvalid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+\.[A-Za-z]{2,}(?:\.[A-Za-z]{2,})*$/;
    if (!mailvalid.test(formData.email)) {
      window.alert('Enter a valid Email');
      return false;
    }
    if (!phvalid.test(String(formData.phonenumber))) {
      window.alert('Enter a 10 Digit phone number');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    if (!validate() || !tlId) return;

    try {
      const res = await api.post(`/users/edit_tl_profile/${tlId}`, {
        ...formData,
        phonenumber: String(formData.phonenumber),
      });
      setAlert({ type: 'success', message: res.data.message });
    } catch (err) {
      setAlert({ type: 'warning', message: err.response?.data?.message || 'Error updating profile' });
    }
  };

  return (
    <>
      <style>{`
        .tl-profile-container {
          max-width: 600px;
          padding: 20px;
          border-radius: 20px;
          box-shadow: 0 0 17px rgba(3, 30, 235, 0.1);
          background: linear-gradient(135deg, white 0%, rgba(193, 241, 193, 0.6) 100%);
          margin: 2% auto;
        }
        .tl-profile-container .form-control {
          width: 90%;
          margin: 0 auto 15px auto;
        }
        .tl-profile-container label {
          display: block;
          margin-left: 5%;
          font-weight: 500;
        }
        .tl-profile-container h1 {
          text-align: center;
          margin-bottom: 25px;
        }
        .tl-btn-submit, .tl-btn-reset {
          display: block;
          width: 50%;
          margin: 15px auto;
          border-radius: 25px;
        }
      `}</style>

      {alert && (
        <div className={`alert alert-${alert.type === 'warning' ? 'danger' : 'success'} alert-dismissible text-center`}>
          <h2>{alert.message}</h2>
          <button className="close" onClick={() => setAlert(null)}>&times;</button>
        </div>
      )}

      <div className="tl-profile-container">
        <h1>Edit Profile</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>First Name</label>
            <input
              type="text"
              placeholder="Enter First Name"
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
              placeholder="Enter Last Name"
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
              placeholder="Enter Username"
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
              placeholder="Enter Email"
              className="form-control"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Address</label>
            <textarea
              className="form-control"
              placeholder="Enter Address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            ></textarea>
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="number"
              placeholder="Enter Phone Number"
              className="form-control"
              required
              value={formData.phonenumber}
              onChange={(e) => setFormData({ ...formData, phonenumber: e.target.value })}
            />
          </div>

          <button type="submit" className="btn btn-primary tl-btn-submit">Update Profile</button>
          <Link
            to="/tl/reset-password"
            onClick={(e) => {
              if (!window.confirm('Are you sure you want to change password?')) {
                e.preventDefault();
              }
            }}
            className="btn btn-secondary tl-btn-reset w-100"
          >
            Reset Password
          </Link>
        </form>
      </div>
    </>
  );
}