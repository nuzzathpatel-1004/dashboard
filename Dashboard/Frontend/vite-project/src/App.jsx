import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import MarkAttendance from "./pages/MarkAttendance";
import AttendanceRecords from "./pages/AttendanceRecords"; // 1. Ye import kar
import Accounts from "./pages/Accounts";
import Payroll from "./pages/Payroll";
import Policies from "./pages/Policies";
import Reports from "./pages/Reports";
import Performance from "./pages/Performance";

function App() {
  return (
    <BrowserRouter>
      <Sidebar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/students" element={<Students />} />
        <Route path="/mark-attendance" element={<MarkAttendance />} />
        <Route path="/attendance-records" element={<AttendanceRecords />} /> {/* 2. Ye route add kar */}
        <Route path="/accounts" element={<Accounts />} />
        <Route path="/payroll" element={<Payroll />} />
        <Route path="/policies" element={<Policies />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/performance" element={<Performance />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;