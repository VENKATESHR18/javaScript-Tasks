
import { useState, useEffect } from 'react';
import './App.css';

function App() {

  // Store student details
  const [students, setStudents] = useState([]);

  // Store form input values
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    course: ''
  });

  // Store editing student ID
  const [editId, setEditId] = useState(null);

  // Load data from LocalStorage
  useEffect(() => {
    const savedStudents = localStorage.getItem('students');

    if (savedStudents) {
      setStudents(JSON.parse(savedStudents));
    }
  }, []);

  // Save data whenever students change
  useEffect(() => {
    localStorage.setItem(
      'students',
      JSON.stringify(students)
    );
  }, [students]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Add or Update student
  const handleSubmit = (e) => {
    e.preventDefault();

    // Empty field validation
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.age.trim() ||
      !formData.course.trim()
    ) {
      alert('Please fill all fields!');
      return;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      alert('Please enter a valid email!');
      return;
    }

    if (
      Number(formData.age) <= 0 ||
      !Number.isInteger(Number(formData.age))
    ) {
      alert('Please enter a valid age!');
      return;
    }

    if (editId !== null) {

      // UPDATE operation
      const updatedStudents = students.map((student) =>
        student.id === editId
          ? { ...student, ...formData }
          : student
      );

      setStudents(updatedStudents);
      setEditId(null);

    } else {

      // CREATE operation
      const newStudent = {
        id: Date.now(),
        ...formData
      };

      setStudents([...students, newStudent]);

    }

    // Clear form
    setFormData({
      name: '',
      email: '',
      age: '',
      course: ''
    });
  };

  // Edit student
  const handleEdit = (student) => {
    setFormData({
      name: student.name,
      email: student.email,
      age: student.age,
      course: student.course
    });

    setEditId(student.id);
  };

  // Delete student
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmDelete) {
      const remainingStudents = students.filter(
        (student) => student.id !== id
      );

      setStudents(remainingStudents);
    }
  };

  // Cancel editing
  const handleCancel = () => {
    setEditId(null);

    setFormData({
      name: '',
      email: '',
      age: '',
      course: ''
    });
  };

  return (
    <div className="container">

      <h1>Student Management System</h1>

      {/* Student Form */}
      <div className="form-container">

        <h2>
          {editId !== null ? 'Edit Student' : 'Add Student'}
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Student Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
          />

          <input
            type="text"
            name="course"
            placeholder="Course"
            value={formData.course}
            onChange={handleChange}
          />

          <button type="submit">
            {editId !== null ? 'Update Student' : 'Add Student'}
          </button>

          {editId !== null && (
            <button
              type="button"
              className="cancel-btn"
              onClick={handleCancel}
            >
              Cancel
            </button>
          )}

        </form>

      </div>

      {/* Student Table */}
      <div className="table-container">

        <h2>Student Details</h2>

        <table>

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {students.length > 0 ? (

              students.map((student, index) => (

                <tr key={student.id}>

                  <td>{index + 1}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.age}</td>
                  <td>{student.course}</td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(student)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(student.id)}
                    >
                      Delete
                    </button>
                  </td>

                </tr>

              ))

            ) : (

              <tr>
                <td colSpan="6">
                  No students found
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default App;
