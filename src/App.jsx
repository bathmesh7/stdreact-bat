
import React from "react";
import "./App.css";

function App() {
  const students = [
    {
      name: "Arun Kumar",
      roll: "101",
      department: "Computer Science",
      year: "2nd Year",
      image: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      name: "Priya Sharma",
      roll: "102",
      department: "Information Technology",
      year: "3rd Year",
      image: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      name: "Rahul Kumar",
      roll: "103",
      department: "Electronics",
      year: "1st Year",
      image: "https://randomuser.me/api/portraits/men/45.jpg"
    }
  ];

  return (
    <div>
    
      <nav>
        <h2>Student Gallery</h2>
        <div>
          <a href="#home">Home</a>
          <a href="#students">Students</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

     
      <section id="home">
        <h1>Welcome to Student Gallery</h1>
        <p>Meet our talented students</p>
      </section>

      
      <div className="student-container" id="students">
        {students.map((student, index) => (
          <div className="card" key={index}>
            <img src={student.image} alt={student.name} />
            <h2>{student.name}</h2>
            <p>Roll No: {student.roll}</p>
            <p>Department: {student.department}</p>
            <p>Year: {student.year}</p>
            <button>View Details</button>
          </div>
        ))}
      </div>

      
      <footer id="contact">
        <h2>Contact Us</h2>
        <p>Name: Student Gallery</p>
        <p>Email: studentgallery@gmail.com</p>
        <p>Phone: 9876543210</p>
        <p>Address: Chennai, Tamil Nadu</p>
        <p>© 2026 Student Gallery. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
