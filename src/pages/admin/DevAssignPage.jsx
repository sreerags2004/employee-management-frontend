import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axiosClient';

export default function DevAssignPage() {
  const [departments, setDepartments] = useState([]);
  const [teamleads, setTeamleads] = useState([]);
  const [developers, setDevelopers] = useState([]);
  const [department, setDepartment] = useState('');
  const [teamlead, setTeamlead] = useState('');
  const [developer, setDeveloper] = useState('');
  const [alert, setAlert] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/app/devassignpage')
      .then((res) => setDepartments(res.data.departments || []))
      .catch(() => {});
  }, []);

  const loadDepartmentData = async (dptId) => {
    setDepartment(dptId);
    setTeamlead('');
    setDeveloper('');
    if (!dptId) {
      setTeamleads([]);
      setDevelopers([]);
      return;
    }
    const formData = new FormData();
    formData.append('department_id', dptId);
    try {
      const res = await api.post('/app/toggledpt', formData);
      setTeamleads(res.data.teamleads || []);
      setDevelopers(res.data.developers || []);
    } catch {
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    const formData = new FormData();
    formData.append('department', department);
    formData.append('teamlead', teamlead);
    formData.append('developer', developer);
    try {
      const res = await api.post('/projects/assign_dev_to_tl', formData);
      setAlert({ type: 'success', message: res.data.message });
      setTimeout(() => navigate('/admin/dev-assignments'), 1000);
    } catch (err) {
      setAlert({ type: 'warning', message: err.response?.data?.message || 'Error assigning developer' });
    }
  };

  return (
    <>
      <style>{`
        .assign-dev-card {
          border: none;
          border-radius: 15px;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .assign-dev-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 22px rgba(0, 0, 0, 0.15);
        }
        .assign-dev-header {
          background: linear-gradient(135deg, #28a745, #218838);
          color: white;
          border-top-left-radius: 15px;
          border-top-right-radius: 15px;
          font-weight: 600;
          text-align: center;
          font-size: 20px;
          padding: 15px;
        }
      `}</style>

      {alert && (
        <div className={`alert alert-${alert.type === 'warning' ? 'danger' : 'success'} alert-dismissible text-center container mt-3`} role="alert">
          <h2 style={{ textAlign: 'center' }}>{alert.message}</h2>
          <button type="button" className="close" onClick={() => setAlert(null)}>&times;</button>
        </div>
      )}

      <div className="container mt-5 mb-5">
        <div className="card assign-dev-card">
          <div className="card-header assign-dev-header">
            Assign Developer to Team Lead
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="form-group mb-3">
                <label className="font-weight-bold text-dark">Department</label>
                <select
                  className="form-control"
                  style={{ borderRadius: '8px', height: '45px' }}
                  value={department}
                  onChange={(e) => loadDepartmentData(e.target.value)}
                >
                  <option value="">-- Select Department --</option>
                  {departments.map((dept) => (
                    <option key={dept.id} value={dept.id}>{dept.dpt_name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group mb-3">
                <label className="font-weight-bold text-dark">Team Lead</label>
                <select
                  className="form-control"
                  style={{ borderRadius: '8px', height: '45px' }}
                  value={teamlead}
                  onChange={(e) => setTeamlead(e.target.value)}
                >
                  <option value="">-- Select Team Lead --</option>
                  {teamleads.map((tl) => (
                    <option key={tl.id} value={tl.id}>{tl.first_name} {tl.last_name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group mb-4">
                <label className="font-weight-bold text-dark">Developer</label>
                <select
                  className="form-control"
                  style={{ borderRadius: '8px', height: '45px' }}
                  value={developer}
                  onChange={(e) => setDeveloper(e.target.value)}
                >
                  <option value="">-- Select Developer --</option>
                  {developers.map((dev) => (
                    <option key={dev.id} value={dev.id}>{dev.first_name} {dev.last_name}</option>
                  ))}
                </select>
              </div>

              <div className="text-center">
                <button type="submit" className="btn btn-success btn-lg px-5" style={{ borderRadius: '8px' }}>
                  Assign
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}