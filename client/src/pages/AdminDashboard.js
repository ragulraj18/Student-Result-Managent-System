import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllStudents, publishResult } from '../services/api';
import '../css/Dashboard.css';

const AdminDashboard = () => {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [subjects, setSubjects] = useState([{ name: '', marks: '', maxMarks: 100 }]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await getAllStudents();
      setStudents(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddSubject = () => {
    setSubjects([...subjects, { name: '', marks: '', maxMarks: 100 }]);
  };

  const handleSubjectChange = (index, field, value) => {
    const updated = [...subjects];
    updated[index][field] = field === 'name' ? value : Number(value);
    setSubjects(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await publishResult({ rollNumber: selectedStudent, subjects });
      alert('Result published successfully!');
      setSelectedStudent('');
      setSubjects([{ name: '', marks: '', maxMarks: 100 }]);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to publish result');
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <h2>RRR University - Admin Portal</h2>
        <button onClick={handleLogout}>Logout</button>
      </nav>

      <div className="content">
        <div className="publish-form">
          <h3>Publish Result</h3>
          <form onSubmit={handleSubmit}>
            <select value={selectedStudent} onChange={(e) => setSelectedStudent(e.target.value)} required>
              <option value="">Select Student</option>
              {students.map((student) => (
                <option key={student._id} value={student.rollNumber}>
                  {student.name} - {student.rollNumber}
                </option>
              ))}
            </select>

            {subjects.map((subject, index) => (
              <div key={index} className="subject-row">
                <input
                  type="text"
                  placeholder="Subject Name"
                  value={subject.name}
                  onChange={(e) => handleSubjectChange(index, 'name', e.target.value)}
                  required
                />
                <input
                  type="number"
                  placeholder="Marks"
                  value={subject.marks}
                  onChange={(e) => handleSubjectChange(index, 'marks', e.target.value)}
                  required
                />
                <input
                  type="number"
                  placeholder="Max Marks"
                  value={subject.maxMarks}
                  onChange={(e) => handleSubjectChange(index, 'maxMarks', e.target.value)}
                  required
                />
              </div>
            ))}

            <button type="button" onClick={handleAddSubject} className="add-btn">Add Subject</button>
            <button type="submit">Publish Result</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
