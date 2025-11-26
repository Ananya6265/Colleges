import React, { useState, useEffect } from "react";
import { Button, Modal, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { getCoursesAPI, addCourseAPI } from "../services/allAPI";

export default function CourseCard() {
  const [courses, setCourses] = useState([]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newCourse, setNewCourse] = useState({ name: "", description: "", students: "", teachers: "" });

  

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await getCoursesAPI(token);
        const coursesArray = Array.isArray(data) ? data : data?.courses || [];
        setCourses(coursesArray);
      } catch (err) {
        console.error("Failed to fetch courses:", err.message);
        setCourses([]);
      }
    };
    fetchCourses();
  }, [token]);

  const handleAddCourse = async () => {
    if (!newCourse.name || !newCourse.description) return alert("Please fill required fields");

    const courseToAdd = {
      name: newCourse.name,
      description: newCourse.description,
      students: newCourse.students.split(",").map(s => s.trim()).filter(Boolean),
      teachers: newCourse.teachers.split(",").map(t => t.trim()).filter(Boolean),
    };

    try {
      const response = await addCourseAPI(courseToAdd, token);
      setCourses(prev => [...prev, response?.course || courseToAdd]);
      setShowAddModal(false);
      setNewCourse({ name: "", description: "", students: "", teachers: "" });
    } catch (err) {
      alert(err.message || "Server error");
    }
  };

  const handleCloseUpdate = () => setShowUpdateModal(false);

  return (
    <div className="container py-5">
      <h2 className="mb-5 fw-bold text-center" style={{ color: "#ff7a18" }}>Our Courses</h2>

      <div className="text-center mb-4">
        <Button
        className="text-light fw-bold"
          variant="warning"
          onClick={() => setShowAddModal(true)}
          style={{ borderRadius: "30px", padding: "10px 30px", fontWeight: "600" }}
        >
          Add Course
        </Button>
      </div>

      <div className="row justify-content-center">
        {Array.isArray(courses) && courses.length > 0 ? (
          courses.map((course, i) => (
            <div key={i} className="col-md-4 col-lg-3 mb-4">
              <div
                className="card shadow-sm p-4 d-flex flex-column align-items-center"
                style={{
                  borderRadius: "25px",
                  background: "#ffffff",
                  textAlign: "center",
                  padding: "25px",
                  minHeight: "360px",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                  border: "none",
                }}
              >
                <h4 className="fw-bold" style={{ fontSize: "1.3rem", color: "#ff7a18" }}>{course.name}</h4>
                <p className="text-muted mt-2" style={{ fontSize: "0.9rem" }}>Duration: 3 years</p>
                <p className="mt-3 px-2" style={{ fontSize: "0.95rem", color: "#555", lineHeight: "1.5" }}>
                  {course.description}
                </p>

               
                <Button
                  className="btn mt-auto"
                  style={{
                    backgroundColor: "#ff7a18",
                    color: "#fff",
                    borderRadius: "30px",
                    padding: "10px 25px",
                    fontWeight: "600",
                    border: "none",
                  }}
                  onClick={() => navigate(`/view-course/${course._id}`)} 
                >
                  View Details
                </Button>

               
              </div>
            </div>
          ))
        ) : (
          <p className="text-center">No courses available</p>
        )}
      </div>

     
      <Modal show={showAddModal} onHide={() => setShowAddModal(false)} centered>
        <Modal.Header closeButton><Modal.Title style={{color:"#ff7a18"}}>Add New Course</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Course Name</Form.Label>
              <Form.Control type="text" value={newCourse.name} onChange={e => setNewCourse({ ...newCourse, name: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" value={newCourse.description} onChange={e => setNewCourse({ ...newCourse, description: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Students </Form.Label>
              <Form.Control type="text" value={newCourse.students} onChange={e => setNewCourse({ ...newCourse, students: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Teachers </Form.Label>
              <Form.Control type="text" value={newCourse.teachers} onChange={e => setNewCourse({ ...newCourse, teachers: e.target.value })} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowAddModal(false)}>Cancel</Button>
          <Button className="text-light
          fw-bold" variant="warning" onClick={handleAddCourse}>Add Course</Button>
        </Modal.Footer>
      </Modal>

    </div>
  );
}
