import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
     <section
  className="hero mb-5 d-flex align-items-center justify-content-center"
  style={{
    height: "70vh",
    backgroundImage: `
      linear-gradient(rgba(244, 185, 113, 0.75), rgba(255, 140, 0, 0.45)),
      url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQb2X2RmbFsAApyJYn54eZWnXAu4fmi8Qa4zg&s=1')
    `,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    color: "white",
    textAlign: "center",
    padding: "40px"
  }}
>
  <div>
    <h1 className="display-4 fw-bold mb-3">Welcome to Raynott College
</h1>
    <p className="lead mb-4">Quality Education • Friendly Campus • Modern Labs</p>

    <div>
      <Link className="btn btn-light btn-lg me-3 shadow-sm" to="/course">
        Explore Courses
      </Link>
      <Link className="btn btn-outline-light btn-lg border-2 shadow-sm" to="/contact">
        Contact Us
      </Link>
    </div>
  </div>
</section>


     <section className="container mb-5">
  <h3 className="mb-5 fw-bold text-center" style={{ color: "#ff7a18" }}>
    Popular Courses
  </h3>

  <div className="row justify-content-center">
    {[
      {
        name: "BSc Computer Science",
        desc: "A program focused on programming, data structures, algorithms, and emerging technologies like AI and cloud computing."
      },
      {
        name: "BCom",
        desc: "A commerce-based program covering accounting, finance, business law, and taxation to prepare students for corporate careers."
      },
      {
        name: "BA English",
        desc: "A literature-focused course that builds strong communication skills and analytical thinking through classics and modern texts."
      },
      {
        name: "MSc Mathematics",
        desc: "An advanced program exploring pure and applied mathematics, ideal for research, data science, and academic careers."
      }
    ].map((course, i) => (
      <div key={i} className="col-md-3 mb-4">
        <div
          className="card h-100 text-center p-4 shadow-lg border-0"
          style={{
            borderRadius: "20px",
            background: "linear-gradient(135deg, #fffefc, #fef3e7)",
            transition: "0.3s ease",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-10px)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
        >
          <h5 className="fw-bold mb-3">{course.name}</h5>
          <p className="text-muted" style={{ fontSize: "14px" }}>Duration: 3 years</p>
          <p style={{ fontSize: "15px" }}>{course.desc}</p>

         <Link to="/view" state={{ course }} className="mt-auto">
  <button
    className="btn fw-bold text-white"
    style={{
      background: "#ff7a18",
      borderRadius: "30px",
      padding: "10px 25px",
      marginTop: "15px",
      transition: "0.3s",
    }}
  >
    View Details
  </button>
</Link>

        </div>
      </div>
    ))}
  </div>
</section>


<section className="container mb-5">
  <h3 className="mb-4 fw-bold text-center text-orange">Why Choose Us?</h3>

  <div className="row text-center">
    {[
      {
        title: "Experienced Faculty",
        desc: "Our teachers are highly qualified and industry experienced.",
        icon: "bi-person-check"
      },
      {
        title: "Modern Labs",
        desc: "Fully equipped computer labs and digital library.",
        icon: "bi-pc-display"
      },
      {
        title: "Placement Support",
        desc: "Strong industry connections and placement drives.",
        icon: "bi-briefcase"
      }
    ].map((item, i) => (
      <div key={i} className="col-md-4 mb-4">
        <div
          className="card p-4 shadow-sm border-0 h-100"
          style={{
            borderRadius: "20px",
            background: "linear-gradient(to bottom right, #fff7f0, #ffffff)",
            transition: "0.35s",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-10px)";
            e.currentTarget.style.boxShadow = "0 20px 35px rgba(0,0,0,0.12)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.1)";
          }}
        >
          <div

          >
            <i className={`bi ${item.icon}`}></i>
          </div>

          <h5 className="fw-bold">{item.title}</h5>
          <p className="text-muted">{item.desc}</p>
        </div>
      </div>
    ))}
  </div>
</section>

    </>
  );
}
