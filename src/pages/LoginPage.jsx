import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [alert, setAlert] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    try {
      const data = await login(username, password);
      if (data.user_type === 1) navigate('/admin/home');
      else if (data.user_type === 2) navigate('/tl/home');
      else if (data.user_type === 3) navigate('/dev/home');
    } catch (err) {
      const msg = err.response?.data?.message || 'Username or Password incorrect';
      setAlert({ type: 'danger', message: msg });
    }
  };

  return (
    <>
      <style>{`
        .login-outer-box {
          background: linear-gradient(135deg, rgba(216, 255, 216, 0.7) 0%, rgba(0, 0, 0, 0.6) 100%);
        }
        .login-card {
          background-color: rgba(0, 0, 0, 0.4);
          box-shadow: 0 0 17px rgba(3, 30, 235, 0.1);
          border-radius: 20px;
          padding: 20px;
          margin-bottom: 200px;
          margin-top: 100px;
        }
        .login-fluid {
          height: 100%;
          padding-top: 100px;
        }
      `}</style>

      {alert && (
        <div className={`alert alert-${alert.type} alert-dismissible text-center`}>
          <h2 style={{ textAlign: 'center' }}>{alert.message}</h2>
          <button className="close" onClick={() => setAlert(null)}>&times;</button>
        </div>
      )}

      <br />
      <div className="container-fluid login-fluid">
        <div className="row justify-content-center">
          <div className="col col-lg-5">
            <div className="container mt-5 login-outer-box login-card">
              <br />
              <h1 style={{ textAlign: 'center', color: 'white' }}>Login</h1>
              <br />
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="text-light"><b>Username</b></label>
                  <input
                    type="text"
                    className="form-control mb-4"
                    required
                    placeholder="Enter Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                  <label className="text-light"><b>Paassword</b></label>
                  <input
                    type="password"
                    className="form-control"
                    required
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <button className="btn btn-success mt-3 btn-block">Submit</button>
                <br />
                <div className="text-center">
                  <p className="text-light">
                    Dont have an Account? <Link to="/signup" style={{ color: 'blue' }}>Signup</Link>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}