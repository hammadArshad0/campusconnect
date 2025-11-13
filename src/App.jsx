// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/shared/navbar';
import AuthForm from './components/auth/authForm';
import StudentDashboard from './components/student/studentDashboard';
import ClubDashboard from './components/club/clubDashboard';
import AdminPanel from './components/admin/admin';

function App() {
  return (
    <BrowserRouter>
      {/* Navbar is on every page */}
      <Navbar /> 

      <Routes>
        {/* Student Dashboard is the home page */}
        <Route path="/" element={<StudentDashboard />} />

        {/* Auth Page */}
        <Route path="/login" element={<AuthForm />} />

        {/* Role-Specific Dashboards */}
        <Route path="/dashboard/club" element={<ClubDashboard />} />
        <Route path="/dashboard/admin" element={<AdminPanel/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;