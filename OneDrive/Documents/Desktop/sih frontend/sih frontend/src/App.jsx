import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import RequireRole from "./components/RequireRole.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Courses from "./pages/Courses.jsx";
import MyCourses from "./pages/MyCourses.jsx";
import CourseDetail from "./pages/CourseDetail.jsx";
import TakeTest from "./pages/TakeTest.jsx";
import Announcements from "./pages/Announcements.jsx";
import Feedback from "./pages/Feedback.jsx";
import Profile from "./pages/Profile.jsx";
import Trainer from "./pages/Trainer.jsx";
import Admin from "./pages/Admin.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Navigate to="/courses" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/courses" element={<RequireRole><Courses /></RequireRole>} />
          <Route path="/courses/:id" element={<RequireRole><CourseDetail /></RequireRole>} />
          <Route path="/my-courses" element={<RequireRole roles={["trainee"]}><MyCourses /></RequireRole>} />
          <Route path="/tests/:id" element={<RequireRole roles={["trainee"]}><TakeTest /></RequireRole>} />
          <Route path="/profile" element={<RequireRole><Profile /></RequireRole>} />
          <Route path="/feedback" element={<RequireRole><Feedback /></RequireRole>} />
          <Route path="/trainer" element={<RequireRole roles={["trainer"]}><Trainer /></RequireRole>} />
          <Route path="/admin" element={<RequireRole roles={["admin"]}><Admin /></RequireRole>} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
    </>
  );
}
