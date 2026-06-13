import { useState, useEffect } from "react";
import axios from "axios";

function AttendanceRecords() {
  const [records, setRecords] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const fetchRecords = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/attendance/date/${date}`);
      setRecords(res.data);
    } catch (err) {
      console.log("Error fetching records:", err);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, [date]);

  return (
    <div className="main-content"> {/* Ye line sabse important hai */}
      <h2>Attendance Records</h2>

      <div style={{ margin: "20px 0" }}>
        <label>Select Date: </label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{ padding: "8px", marginLeft: "10px" }}
        />
      </div>

      <table border="1" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f3f4f6" }}>
            <th style={{ padding: "10px" }}>Student ID</th>
            <th style={{ padding: "10px" }}>Student Name</th>
            <th style={{ padding: "10px" }}>Date</th>
            <th style={{ padding: "10px" }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {records.length === 0? (
            <tr>
              <td colSpan="4" style={{ padding: "20px", textAlign: "center" }}>
                No records found for {date}
              </td>
            </tr>
          ) : (
            records.map((record) => (
              <tr key={record.id}>
                <td style={{ padding: "10px" }}>{record.studentId}</td>
                <td style={{ padding: "10px" }}>{record.studentName}</td>
                <td style={{ padding: "10px" }}>{record.date}</td>
                <td style={{ padding: "10px" }}>
                  <span style={{
                    color: record.status === 'Present'? 'green' : 'red',
                    fontWeight: "bold"
                  }}>
                    {record.status}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AttendanceRecords;