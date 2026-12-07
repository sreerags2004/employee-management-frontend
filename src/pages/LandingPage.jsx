import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <>
      <style>{`
        .hero-section {
          background: linear-gradient(135deg, #198754 0%, #151616 100%);
          min-height: 90vh;
          color: white;
        }
        .hero-body {
          background: rgba(255, 255, 255, 0.15);
          border-radius: 20px;
          max-width: 800px;
          backdrop-filter: blur(8px);
          color: #fff;
        }
        .landing-btn-primary {
          background-color: #0dcaf0;
          border: none;
          color: #fff;
        }
        .landing-btn-primary:hover {
          background-color: #198754;
          color: #fff;
        }
        .landing-btn-outline {
          border: 1px solid #f0ad4e;
          color: #f0ad4e;
        }
        .landing-btn-outline:hover {
          background-color: #f0ad4e;
          color: white;
        }
        .manag {
          color: #69ff8e;
        }
      `}</style>
      <div className="container-fluid hero-section d-flex align-items-center justify-content-center text-center">
        <div className="hero-body p-5">
          <h1 className="display-4 font-weight-bold">
            Welcome to <span className="manag">Manageoo</span>
          </h1>
          <p>An Intelligent IT Project Management System for Admins, Team Leads, and Developers.</p>
          <div className="mt-4">
            <Link to="/login" className="btn landing-btn-primary mr-2">Lets Goo</Link>
            <Link to="/about" className="btn landing-btn-outline">Learn More</Link>
          </div>
        </div>
      </div>
    </>
  );
}