export default function AboutPage() {
  return (
    <>
      <style>{`
        .about-hero {
          background: linear-gradient(135deg, rgba(74, 255, 77, 0.1), rgba(0, 0, 0, 0.9));
          padding: 100px 20px;
          text-align: center;
          color: white;
        }
        .about-hero h1 {
          font-size: 3rem;
          font-weight: 700;
          color: rgb(74, 255, 77);
        }
        .about-hero p {
          font-size: 1.2rem;
          color: #ccc;
        }
        .about-section {
          padding: 60px 0;
          color: white;
        }
        .about-section img {
          border-radius: 15px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.5);
        }
        .mission-box {
          background-color: rgba(255,255,255,0.05);
          border-radius: 12px;
          padding: 30px;
          height: 100%;
          transition: 0.3s;
        }
        .mission-box:hover {
          transform: translateY(-5px);
          background-color: rgba(74, 255, 77, 0.1);
        }
      `}</style>

      <section className="about-hero">
        <div className="container">
          <h1>About Manageoo</h1>
          <p>We simplify project management and empower teams to achieve more with less effort.</p>
        </div>
      </section>

      <section className="about-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-md-6">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
                className="img-fluid"
                alt="About Manageoo"
              />
            </div>
            <div className="col-md-6">
              <h2 className="text-success font-weight-bold mb-3">Who We Are</h2>
              <p className="text-light">
                Manageoo is a modern project management platform designed to make collaboration seamless and efficient. From startups to enterprises, we help teams organize, track, and deliver their work with clarity and confidence.
              </p>
              <p className="text-light">
                Our mission is simple: to empower teams by providing tools that reduce complexity, improve productivity, and foster innovation. We believe in transparency, agility, and excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6 mb-3">
              <div className="mission-box">
                <h4 className="text-success">Our Mission</h4>
                <p className="text-light">
                  To simplify project management for teams across industries by delivering intuitive, reliable, and scalable solutions.
                </p>
              </div>
            </div>
            <div className="col-md-6 mb-3">
              <div className="mission-box">
                <h4 className="text-success">Our Vision</h4>
                <p className="text-light">
                  To become the go-to platform for modern teams who want to collaborate smarter, achieve goals faster, and grow stronger together.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}