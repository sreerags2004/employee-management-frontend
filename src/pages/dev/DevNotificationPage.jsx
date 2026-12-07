import { useEffect, useState } from 'react';
import api from '../../api/axiosClient';

export default function DevNotificationPage() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    api.get('/app/devnotificationpage')
      .then((res) => setNotifications(res.data.notifications || []))
      .catch(() => {});
  }, []);

  const deletenotif = async (notifId) => {
    try {
      await api.delete(`/users/delete_notification/${notifId}`);
      setNotifications((prev) => prev.filter((n) => n.id !== notifId));
    } catch {
    }
  };

  return (
    <>
      <style>{`
        .dev-notif-heading {
          font-weight: 600;
          color: #333;
        }
        .dev-notif-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .dev-notif-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.15);
        }
        .close-btn {
          position: absolute;
          top: 10px;
          right: 15px;
          background: transparent;
          border: none;
          font-size: 20px;
          font-weight: bold;
          cursor: pointer;
          color: #333;
          transition: color 0.2s;
        }
      `}</style>

      <div className="container mt-4">
        <h3 className="mb-4 text-center dev-notif-heading">Notifications</h3>

        {notifications.map((notification) => (
          <div key={notification.id} className="card shadow-sm mb-3 border-0 rounded-lg position-relative dev-notif-card">
            <div className="card-body">
              <p className="mb-0">{notification.message}</p>
              <span className="badge bg-success text-white mt-1">
                {new Date(notification.created_at).toLocaleString()}
              </span>
              <button type="button" className="close-btn" onClick={() => deletenotif(notification.id)}>
                &times;
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}