import { Link, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const menuStyle = {
    color: "white",
    textDecoration: "none",
    padding: "12px 20px",
    display: "block",
    cursor: "pointer"
  };

  return (
    <div style={{ 
      width: "220px", 
      background: "#1e3a8a", 
      height: "100vh", 
      color: "white",
      position: "fixed",
      left: 0,
      top: 0
    }}>
      <h2 style={{ padding: "20px", margin: 0, borderBottom: "1px solid #374151" }}>
        Nuzzath
      </h2>

      <div style={{ marginTop: "20px" }}>
        <Link to="/" style={menuStyle}>Dashboard</Link>
        <Link to="/students" style={menuStyle}>Students</Link>
        <Link to="/mark-attendance" style={menuStyle}>Mark Attendance</Link>
        <Link to="/attendance-records" style={menuStyle}>Attendance Records</Link>
        <Link to="/accounts" style={menuStyle}>Accounts</Link>
        <Link to="/payroll" style={menuStyle}>Payroll</Link>
        <Link to="/policies" style={menuStyle}>Policies</Link>
        <Link to="/reports" style={menuStyle}>Reports</Link>
        <Link to="/performance" style={menuStyle}>Performance</Link>
        
        <div 
          onClick={handleLogout} 
          style={{...menuStyle, marginTop: "20px", borderTop: "1px solid #374151"}}
        >
          Log Out
        </div>
      </div>
    </div>
  );
}

export default Sidebar;