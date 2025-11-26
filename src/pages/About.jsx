import React from "react";

export default function About() {
  return (
    <div className="container my-5">
      <div className="row align-items-center">

        <div className="col-lg-6 text-center mt-4 mt-lg-0">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeL3rIPYPOZlFPAscYzJE9Ev7KhOrVk8WJqMPtCtXBArOKx2tJlPdclfDRRmNWWYyW3Go&usqp=CAU"
            alt="College"
            className="img-fluid shadow rounded"
            style={{
              borderRadius: "20px",
              objectFit: "cover",
              width: "100%",
              maxHeight: "450px"
            }}
          />
        </div>


        <div className="col-lg-6">
          <h2 className="fw-bold mb-4" style={{ color: "#ff7a18" }}>About Us</h2>

          <p style={{ textAlign: "justify" }}>
            A college is an institution that provides higher education and training 
            in various fields. It offers academic programs, experienced faculty, 
            and infrastructure like libraries and labs. Colleges provide opportunities 
            for students to learn, grow, and develop skills, preparing them for 
            their careers.
          </p>

          <p style={{ textAlign: "justify" }}>
            They also offer extracurricular activities, events, and clubs that 
            help students build connections and make friends. Overall, college is 
            a transformative experience that shapes students' futures.
          </p>

         
        </div>

     

      </div>
    </div>
  );
}
