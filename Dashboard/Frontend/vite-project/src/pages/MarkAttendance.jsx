import { useEffect, useState } from "react";
import axios from "axios";

function MarkAttendance() {
  const [students, setStudents] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/students").then(res => setStudents(res.data));
  }, []);

  const markAttendance = async (studentId, studentName, status) => {
    await axios.post("http://localhost:5000/api/attendance", {
      studentId, studentName, date, status
    });
    alert(`${studentName} marked ${status}`);
  };

  return (
    <div className="main-content"> {/* Ye line sabse important hai */}
      <h2>Mark Attendance</h2>
      <input type="date" value={date} onChange={e => setDate(e.target.value)} />

      <table border="1" style={{ marginTop: "20px", width: "100%" }}>
        <thead><tr><th>Name</th><th>Roll No</th><th>Action</th></tr></thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.rollNo}</td>
              <td>
                <button onClick={() => markAttendance(s.id, s.name, 'Present')}>Present</button>
                <button onClick={() => markAttendance(s.id, s.name, 'Absent')}>Absent</button>
                <button onClick={() => markAttendance(s.id, s.name, 'Late')}>Late</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MarkAttendance;