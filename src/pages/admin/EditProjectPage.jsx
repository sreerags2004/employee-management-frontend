import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api/axiosClient';

export default function EditProjectPage() {
  const { id } = useParams();
  const [teamleads, setTeamleads] = useState([]);
  const [formData, setFormData] = useState({
    prj_name: '',
    description: '',
    client_name: '',
    client_detail: '',
    teamlead: '',
    startdate: '',
    enddate: '',
  });
  const [requirement, setRequirement] = useState(null);
  const [alert, setAlert] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/projects/editproject/${id}`)
      .then((res) => {
        const { project, teamleads: tls } = res.data;
        setTeamleads(tls || []);
        setFormData({
          prj_name: project.project_name || '',
          description: project.description || '',
          client_name: project.client_name || '',
          client_detail: project.client_detail || '',
          teamlead: project.teamlead_id ? String(project.teamlead_id) : '',
          startdate: project.startdate || '',
          enddate: project.enddate || '',
        });
      })
      .catch(() => {});
  }, [id]);

  const validate = () => {
    const sdat = new Date(formData.startdate);
    const edat = new Date(formData.enddate);
    const today = new Date();
    if (sdat < today) {
      window.alert('Start date cannot be befor today');
      return false;
    }
    if (edat < sdat) {
      window.alert('Enddate cannot be before startdate');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    if (!validate()) return;

    const payload = new FormData();
    payload.append('prj_name', formData.prj_name);
    payload.append('description', formData.description);
    payload.append('client_name', formData.client_name);
    payload.append('client_detail', formData.client_detail);
    payload.append('startdate', formData.startdate);
    payload.append('enddate', formData.enddate);
    payload.append('teamlead', formData.teamlead);
    if (requirement) payload.append('requirement', requirement);

    try {
      const res = await api.post(`/projects/editproject/${id}`, payload);
      setAlert({ type: 'success', message: res.data.message });
      setTimeout(() => navigate('/admin/projects'), 1000);
    } catch (err) {
      setAlert({ type: 'warning', message: err.response?.data?.message || 'Error editing project' });
    }
  };

  return (
    <>
      <style>{`
        .edit-project-form {
          min-height: 90vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #b3ffe3 0%, #000000 100%);
        }
        .edit-form-container {
          background: rgba(255, 255, 255, 0.8);
          padding: 30px;
          border-radius: 20px;
          max-width: 600px;
          margin-top: 1%;
          margin-bottom: 1%;
          width: 100%;
          box-shadow: 0 8px 20px rgba(0,0,0,0.2);
        }
        .edit-form-container h2 {
          text-align: center;
          margin-bottom: 20px;
          font-weight: bold;
          color: #28a745;
        }
        .edit-form-container .btn-success {
          width: 100%;
          font-size: 18px;
        }
      `}</style>

      {alert && (
        <div className={`alert alert-${alert.type === 'warning' ? 'danger' : 'success'} alert-dismissible text-center`} role="alert">
          <h2 style={{ textAlign: 'center' }}>{alert.message}</h2>
          <button type="button" className="close" onClick={() => setAlert(null)}>&times;</button>
        </div>
      )}

      <div className="edit-project-form">
        <div className="edit-form-container">
          <h2>Edit Project</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Project Name</label>
              <input
                type="text"
                className="form-control"
                required
                value={formData.prj_name}
                onChange={(e) => setFormData({ ...formData, prj_name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Project Description</label>
              <textarea
                className="form-control"
                rows="3"
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              ></textarea>
            </div>

            <div className="form-group">
              <label>Project Requirements</label>
              <input
                type="file"
                className="form-control"
                onChange={(e) => setRequirement(e.target.files[0] || null)}
              />
            </div>

            <div className="form-group">
              <label>Client Name</label>
              <input
                className="form-control"
                type="text"
                required
                value={formData.client_name}
                onChange={(e) => setFormData({ ...formData, client_name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Client Details</label>
              <textarea
                className="form-control"
                rows="3"
                required
                value={formData.client_detail}
                onChange={(e) => setFormData({ ...formData, client_detail: e.target.value })}
              ></textarea>
            </div>

            <div className="form-group">
              <label>Assign to Team Lead</label>
              <select
                className="form-control"
                required
                value={formData.teamlead}
                onChange={(e) => setFormData({ ...formData, teamlead: e.target.value })}
              >
                <option value="">-- Select Team Lead --</option>
                {teamleads.map((tl) => (
                  <option key={tl.id} value={tl.id}>
                    {tl.first_name} {tl.last_name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Start Date</label>
              <input
                type="date"
                className="form-control"
                required
                value={formData.startdate}
                onChange={(e) => setFormData({ ...formData, startdate: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>End Date</label>
              <input
                type="date"
                className="form-control"
                required
                value={formData.enddate}
                onChange={(e) => setFormData({ ...formData, enddate: e.target.value })}
              />
            </div>

            <button type="submit" className="btn btn-success">Edit Project</button>
          </form>
        </div>
      </div>
    </>
  );
}