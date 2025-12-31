import React from "react";
import Login from "./components/auth/Login";
import StudentProfile from "./components/student/StudentProfile";
import StudentAuthPage from "./components/student/StudentAuthPage";
import CourseDetailPage from "./components/student/CourseDetailPage";
import StudentDashboard from "./components/student/StudentDashboard";

const App = () => {
  return (
    <div>
      <StudentAuthPage/>
      <CourseDetailPage/>
      <StudentDashboard/>
    </div>
  );
};

export default App;
