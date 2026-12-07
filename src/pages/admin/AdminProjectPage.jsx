import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axiosClient';

export default function AdminProjectPage() {
  const [prjName, setPrjName] = useState('');
  const [description, setDescription] = useState('');
  const [requirement, setRequirement] = useState(null);
  const [clientName, setClientName] = useState('');
  const [clientDetail, setClientDetail] = useState('');
  const [startdate, setStartdate] = useState('');
  const [enddate, setEnddate] = useState('');
  const [alert, setAlert] = useState(null);
  const navigate = useNavigate();

  const validate = () => {
    const sdat = new Date(startdate);
    const edat = new Date(enddate);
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
    payload.append('prj_name', prjName);
    payload.append('description', description);
    if (requirement) payload.append('requirement', requirement);
    payload.append('client_name', clientName);
    payload.append('client_detail', clientDetail);
    payload.append('startdate', startdate);
    payload.append('enddate', enddate);

    try {
      const res = await api.post('/projects/assignproject', payload);
      setAlert({ type: 'success', message: res.data.message });
      setTimeout(() => navigate('/admin/projects'), 1000);
    } catch (err) {
      const msg = err.response?.data?.message || 'Error creating project';
      setAlert({ type: 'danger', message: msg });
    }
  };

  return (
    <>
      <style>{`
        .project-form {
          min-height: 90vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .form-container {
          background: rgba(255, 255, 255, 0.8);
          padding: 30px;
          border-radius: 20px;
          max-width: 600px;
          margin-top: 1%;
          margin-bottom: 1%;
          width: 100%;
          box-shadow: 0 8px 20px rgba(0,0,0,0.2);
        }
        .form-container h2 {
          text-align: center;
          margin-bottom: 20px;
          font-weight: bold;
          color: #28a745;
        }
        .form-container .btn-success {
          width: 100%;
          font-size: 18px;
        }
      `}</style>

      {alert && (
        <div className={`alert alert-${alert.type} alert-dismissible text-center`} role="alert">
          <h2 style={{ textAlign: 'center' }}>{alert.message}</h2>
          <button type="button" className="close" onClick={() => setAlert(null)}>&times;</button>
        </div>
      )}

      <div className="project-form">
        <div className="form-container">
          <h2>Add New Project</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Project Name</label>
              <input type="text" className="form-control" value={prjName} onChange={(e) => setPrjName(e.target.value)} required />
            </div>

            <div className="form-group">
              <label>Project Description</label>
              <textarea className="form-control" rows="3" value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
            </div>

            <div className="form-group">
              <label>Project Requirements</label>
              <input type="file" className="form-control" onChange={(e) => setRequirement(e.target.files[0] || null)} required />
            </div>

            <div className="form-group">
              <label>Client Name</label>
              <input className="form-control" type="text" value={clientName} onChange={(e) => setClientName(e.target.value)} required />
            </div>

            <div className="form-group">
              <label>Client Details</label>
              <textarea className="form-control" rows="3" value={clientDetail} onChange={(e) => setClientDetail(e.target.value)} required></textarea>
            </div>

            <div className="form-group">
              <label>Start Date</label>
              <input type="date" className="form-control" value={startdate} onChange={(e) => setStartdate(e.target.value)} required />
            </div>

            <div className="form-group">
              <label>End Date</label>
              <input type="date" className="form-control" value={enddate} onChange={(e) => setEnddate(e.target.value)} required />
            </div>

            <button type="submit" className="btn btn-success">Create Project</button>
          </form>
        </div>
      </div>
    </>
  );
}