import React, { useState } from "react";

export default function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSendMessage = async () => {
    if (!formData.name || !formData.email || !formData.message) {
      alert("All fields are required!");
      return;
    }

    try {
      const res = awaitfetch("http://localhost:5000/contact/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Message Sent!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert("Server Error");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "90vh",
        
        padding: "40px",
      }}
    >
      <div
        className="card p-4 shadow"
        style={{
          width: "100%",
          maxWidth: "550px",
          borderRadius: "25px",
          background: "rgba(255, 255, 255, 0.9)",
          border: "2px solid rgba(255, 150, 70, 0.2)",
          boxShadow: "0 15px 30px rgba(0,0,0,0.15)",
        }}
      >
        <h2
          className="text-center mb-4"
          style={{
            color: "#ff6a00",
            fontWeight: "700",
            letterSpacing: "1px",
          }}
        >
          Contact Us
        </h2>

        <form className="row g-3">
          <div className="col-md-6">
            <input
              className="form-control"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>

          <div className="col-md-6">
            <input
              className="form-control"
              placeholder="Email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>

          <div className="col-12">
            <textarea
              className="form-control"
              placeholder="Message"
              rows="4"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
            ></textarea>
          </div>

          <div className="col-12 d-grid">
            <button
              type="button"
              onClick={handleSendMessage}
              className="btn"
              style={{
                background: "linear-gradient(135deg, #ff7a18, #ff9e4a)",
                color: "white",
                padding: "12px",
                borderRadius: "12px",
                fontWeight: "600",
              }}
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
