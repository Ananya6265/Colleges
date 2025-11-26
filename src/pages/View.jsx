import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

function View() {
  const location = useLocation();
  const [course, setCourse] = useState(location.state?.course);

  useEffect(() => {
    if (location.state?.course) {
      localStorage.setItem("courseData", JSON.stringify(location.state.course));
      setCourse(location.state.course);
    } else {
      const savedCourse = localStorage.getItem("courseData");
      if (savedCourse) {
        setCourse(JSON.parse(savedCourse));
      }
    }
  }, []);

  if (!course) {
    return <h2>No Course Data Found</h2>;
  }

  return (
    <div className="container">
      <h1>{course.name}</h1>

      <div className="card p-4 mt-3 shadow">
        <h3>Course Details</h3>
        <p>{course.description}</p>

       

        <h4>Staffs</h4>
        <ul>
          {course.teachers?.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default View;
