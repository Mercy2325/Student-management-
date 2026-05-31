import React, { useState, useEffect } from "react";

import axios from "axios";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";
import "./App.css";

function Login() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username.trim()) {
      navigate("/dashboard");
    }
  };

  return (
    <div className="container">
      <div className="login-box">
        <h2>Student Management Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Student Dashboard</h2>

      <div className="nav-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/add-student">Add Student</Link>
      </div>
    </nav>
  );
}

function Dashboard({students}) {
  
 return (
    <>
      <Navbar />

      <div className="page">
        <h2>Students List</h2>

        <div className="student-grid">
          {students.map((student) => (
            <div key={student.id} className="card">
              <h3>{student.name}</h3>
              <p>{student.email}</p>
              <p>{student.phone}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function AddStudent({students,setStudents}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone:"",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setStudents([...students,form]);

    setForm({
      name: "",
      email: "",
      phone:"",
    });
  };

  return (
    <>
      <Navbar />

      <div className="page">
        <h2>Add Student</h2>

        <form className="student-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Student Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Student Email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Student Phone number"
            value={form.phone}
            onChange={handleChange}
          />

          <button type="submit">Add Student</button>
        </form>
      </div>
    </>
  );
}

function App() {
  const[students,setStudents]=useState([]);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard students={students}/>} />
        <Route path="/add-student" element={<AddStudent students={students} setStudents={setStudents} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;