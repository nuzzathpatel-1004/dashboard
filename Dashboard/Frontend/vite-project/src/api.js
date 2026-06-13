import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api', // Tera backend port 5000 hai
});

// Students APIs
export const getStudents = () => API.get('/students');
export const addStudent = (data) => API.post('/students', data);
export const deleteStudent = (id) => API.delete(`/students/${id}`);

// Attendance APIs  
export const getAttendance = () => API.get('/attendance');
export const markAttendance = (data) => API.post('/attendance', data);
export const getAttendanceByDate = (date) => API.get(`/attendance?date=${date}`);

// Fees API - Screenshot me Fees table dikh raha hai
export const getFees = () => API.get('/fees');

export default API;