import { useState } from 'react';
import api from '../../api/axiosClient';

export default function AdminResetPasswordPage() {
  const [opwd, setOpwd] = useState('');
  const [pwd, setPwd] = useState('');
  const [cpwd, setCpwd] = useState('');
  const [alert, setAlert] = useState(null);

  const validate = () => {
    const pwdValid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (pwd.trim() !== cpwd.trim()) {
      window.alert('Passwords do not match');
      return false;
    }
    if (!pwdValid.test(pwd.trim())) {
      window.alert(
        'Password must be at least 8 characters long and include:\n- One uppercase letter\n- One lowercase letter\n- One number\n- One special character'
      );
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    if (!validate()) return;

    try {
      const res = await api.post('/users/resetpassword', { opwd, pwd });
      setAlert({ type: 'success', message: res.data.message });
      setOpwd('');
      setPwd('');
      setCpwd('');
    } catch (err) {
      const msg = err.response?.data?.message || 'current password incorrect';
      setAlert({ type: 'danger', message: msg });
    }
  };

  return (
    <>
      <style>{`
        .reset-login-container {
          background-color: #fbfbfb;
          box-shadow: 0 0 9px rgba(0, 0, 0, 0.4);
          border-radius: 10px;
          padding: 2rem;
          width: 100%;
          max-width: 420px;
          margin: 2rem auto;
        }
        .lgin {
          width: 100%;
          border-radius: 6px;
          padding: 10px;
          margin-top: 1rem;
        }
        .lgin:hover {
          background-color: #dc3545 !important;
          border-color: #dc3545 !important;
        }
        .reset-input {
          border: 2px solid rgba(96, 96, 96, 0.7);
          border-radius: 5px;
          padding: 10px;
          width: 100%;
        }
        .reset-input:focus {
          outline: none;
          box-shadow: 0 0 9px rgba(0, 0, 0, 0.4);
        }
      `}</style>

      {alert && (
        <div className={`alert alert-${alert.type} text-center`} role="alert">
          <h5 className="mb-0">{alert.message}</h5>
        </div>
      )}

      <div className="container d-flex justify-content-center align-items-center">
        <div className="reset-login-container">
          <form onSubmit={handleSubmit}>
            <h3 className="text-center mb-4">Update Password</h3>
            <div className="form-group mb-3">
              <input
                type="password"
                className="reset-input"
                placeholder="Current Password"
                required
                value={opwd}
                onChange={(e) => setOpwd(e.target.value)}
              />
            </div>
            <div className="form-group mb-3">
              <input
                type="password"
                className="reset-input"
                placeholder="New Password"
                required
                value={pwd}
                onChange={(e) => setPwd(e.target.value)}
              />
            </div>
            <div className="form-group mb-3">
              <input
                type="password"
                className="reset-input"
                placeholder="Confirm Password"
                required
                value={cpwd}
                onChange={(e) => setCpwd(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-dark lgin">Reset</button>
          </form>
        </div>
      </div>
    </>
  );
}