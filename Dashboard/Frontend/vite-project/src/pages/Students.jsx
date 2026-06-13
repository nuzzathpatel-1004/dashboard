import React, { useState, useEffect } from 'react';
import { FiPlus, FiTrash2 } from 'react-icons/fi';
import { getStudents, addStudent, deleteStudent } from '../api';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', rollNo: '', email: '', course: '' });

  // Backend se students laao
  const fetchStudents = async () => {
    try {
      const { data } = await getStudents();
      setStudents(data);
    } catch (err) {
      console.log('Backend error:', err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addStudent(formData);
      setFormData({ name: '', rollNo: '', email: '', course: '' });
      setShowForm(false);
      fetchStudents(); // List refresh karo
    } catch (err) {
      alert('Student add nahi hua');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteStudent(id);
      fetchStudents();
    } catch (err) {
      alert('Delete nahi hua');
    }
  };

  return (
    <div className="page-content">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px' }}>Students List</h1>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          <FiPlus /> Add Student
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '16px' }}>Add New Student</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <input placeholder="Full Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
            <input placeholder="Roll Number" value={formData.rollNo} onChange={(e) => setFormData({...formData, rollNo: e.target.value})} required />
            <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
            <input placeholder="Course" value={formData.course} onChange={(e) => setFormData({...formData, course: e.target.value})} required />
            <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '12px' }}>
              <button type="submit" className="btn-primary">Save Student</button>
              <button type="button" onClick={() => setShowForm(false)} style={{ padding: '10px 20px', border: '1px solid #e2e8f0', borderRadius: '8px', background: 'white' }}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <table style={{ width: '100%', fontSize: '14px' }}>
          <thead>
            <tr style={{ color: '#64748b', borderBottom: '1px solid #e2e8f0' }}>
              <th style={{ padding: '12px 8px', textAlign: 'left' }}>S. No</th>
              <th style={{ padding: '12px 8px', textAlign: 'left' }}>Name</th>
              <th style={{ padding: '12px 8px', textAlign: 'left' }}>Roll No</th>
              <th style={{ padding: '12px 8px', textAlign: 'left' }}>Email</th>
              <th style={{ padding: '12px 8px', textAlign: 'left' }}>Course</th>
              <th style={{ padding: '12px 8px', textAlign: 'left' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, i) => (
              <tr key={student.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '12px 8px' }}>{i + 1}</td>
                <td style={{ padding: '12px 8px', fontWeight: 500 }}>{student.name}</td>
                <td style={{ padding: '12px 8px' }}>{student.rollNo}</td>
                <td style={{ padding: '12px 8px' }}>{student.email}</td>
                <td style={{ padding: '12px 8px' }}>{student.course}</td>
                <td style={{ padding: '12px 8px' }}>
                  <button onClick={() => handleDelete(student.id)} style={{ color: '#ef4444' }}><FiTrash2 /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {students.length === 0 && <p style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>No students found. Add from backend or click Add Student</p>}
      </div>
    </div>
  );
};

export default Students;