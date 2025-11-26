import React from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  return (

<nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm ">
      <div style={{        
        width: "100%",
        padding: "15px 40px",
         background: "linear-gradient(135deg, #ffb44e 0%, #ff8a00 100%)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
        position: "sticky",
        top: 0,
        zIndex: 100,
}}   >
        <Link className="navbar-brand d-flex align-items-center fw-bold text-light" to="/">
          <div  ><i className="fa-solid fa-graduation-cap"></i></div>
          <span> Raynott College</span>
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navmenu">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navmenu">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">

            <li className="nav-item"><NavLink className='nav-link fw-bold text-light' to="/">Home</NavLink></li>
            <li className="nav-item"><NavLink className='nav-link fw-bold text-light' to="/about">About</NavLink></li>
            <li className="nav-item"><NavLink className='nav-link fw-bold text-light' to="/course">Courses</NavLink></li>
            <li className="nav-item"><NavLink className='nav-link fw-bold text-light' to="/admissions">Admission</NavLink></li>
           
           
        
            <li className="nav-item ms-2">
               <Link  to="/login">
              <button
                type="button"
                className="shadow-sm"
                style={{
                  background: "#b51200",
                  border: "none",
                  borderRadius: "14px",
                  padding: "7px 20px",
                  fontWeight: "bold",
                  color: "white",
                  transition: "0.3s",
                }}
              >
                Logoin
                
              </button>
              </Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>

     );
}
