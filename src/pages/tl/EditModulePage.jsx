import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api, { MEDIA_BASE_URL } from '../../api/axiosClient';

export default function EditModulePage() {
  const { id } = useParams();
  const [projects, setProjects] = useState([]);
  const [developers, setDevelopers] = useState([]);
  const [currentReq, setCurrentReq] = useState(null);
  const [formData, setFormData] = useState({
    module_name: '',
    description: '',
    project: '',
    developer: '',
    startdate: '',
    enddate: '',
  });
  const [requirement, setRequirement] = useState(null);
  const [alert, setAlert] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/projects/editmodule/${id}`)
      .then((res) => {
        const { module, projects: prjs, developers: devs } = res.data;
        setProjects(prjs || []);
        setDevelopers(devs || []);
        setCurrentReq(module.requirement || null);
        setFormData({
          module_name: module.module_name || '',
          description: module.description || '',
          project: module.project_id ? String(module.project_id) : '',
          developer: module.developer_id ? String(module.developer_id) : '',
          startdate: module.startdate || '',
          enddate: module.enddate || '',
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
    payload.append('module_name', formData.module_name);
    payload.append('description', formData.description);
    payload.append('project', formData.project);
    payload.append('developer', formData.developer);
    payload.append('startdate', formData.startdate);
    payload.append('enddate', formData.enddate);
    if (requirement) payload.append('requirement', requirement);

    try {
      const res = await api.post(`/projects/editmodule/${id}`, payload);
      setAlert({ type: 'success', message: res.data.message });
      setTimeout(() => navigate('/tl/modules'), 1000);
    } catch (err) {
      setAlert({ type: 'danger', message: err.response?.data?.message || 'Error updating module' });
    }
  };

  return (
    <>
      <style>{`
        .edit-mod-card {
          max-width: 700px;
          margin: auto;
          border-radius: 15px;
          box-shadow: 0 6px 18px rgba(0,0,0,0.1);
        }
        .edit-mod-card h3 {
          color: #333;
          font-weight: 600;
        }
      `}</style>

      <div className="container mt-5">
        {alert && (
          <div className={`alert alert-${alert.type} text-center`}>
            {alert.message}
          </div>
        )}

        <div className="card p-4 edit-mod-card">
          <h3 className="mb-4 text-center">Edit Module</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Module Name</label>
              <input
                type="text"
                className="form-control"
                required
                value={formData.module_name}
                onChange={(e) => setFormData({ ...formData, module_name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                className="form-control"
                rows="4"
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              ></textarea>
            </div>

            <div className="form-group">
              <label>Requirement Document (PDF/Doc)</label><br />
              {currentReq && (
                <>
                  <a href={`${MEDIA_BASE_URL}${currentReq}`} className="text-dark" target="_blank" rel="noreferrer">
                    View Current File
                  </a>
                  <br />
                </>
              )}
              <input
                type="file"
                className="form-control"
                onChange={(e) => setRequirement(e.target.files[0] || null)}
              />
            </div>

            <div className="form-group">
              <label>Project</label>
              <select
                className="form-control"
                required
                value={formData.project}
                onChange={(e) => setFormData({ ...formData, project: e.target.value })}
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>{p.project_name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Assign to Developer</label>
              <select
                className="form-control"
                required
                value={formData.developer}
                onChange={(e) => setFormData({ ...formData, developer: e.target.value })}
              >
                <option value="">-- Select Developer --</option>
                {developers.map((dev) => (
                  <option key={dev.id} value={dev.id}>{dev.username}</option>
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

            <div className="text-center">
              <button type="submit" className="btn btn-primary px-4">Update Module</button>
              <Link to="/tl/modules" className="btn btn-secondary px-4 ml-2">Cancel</Link>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}