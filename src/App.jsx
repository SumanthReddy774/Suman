import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import StudentLogin from "./StudentLogin";
import Dashboard from "./Dashboard";
import Subjects from "./Subjects";
import Courses from "./Courses";
import Assignments from "./Assignments";
import Attendance from "./Attendance";
import ExamSection from "./ExamSection";
import Timetable from "./Timetable";
import FeesPayment from "./FeesPayment";
import TutionFee from "./TutionFee";
import HostelFee from "./HostelFee";
import LibraryFee from "./LibraryFee";
import Library from "./Library";
import Profile from "./Profile";
import Cgpa from "./Cgpa";
import Settings from "./Settings";
import Announcement from "./Announcements";
import Events from "./Events";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<StudentLogin />} />
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="courses" element={<Courses />} />
          <Route path="subjects" element={<Subjects />} />
          <Route path="timetable" element={<Timetable />} />
          <Route path="assignments" element={<Assignments />} />
          <Route path="announcements" element={<Announcement />} />
          <Route path="events" element={<Events />} />



          {/* ✅ Only single Attendance route */}
          <Route path="attendance" element={<Attendance />} />


          <Route path="exams" element={<ExamSection />} />
          <Route path="library" element={<Library />} />
          <Route path="profile" element={<Profile />} />
          <Route path="cgpa" element={<Cgpa />} />
          <Route path="settings" element={<Settings />} />

          {/* Fees Payment routes */}
          <Route path="feespayment" element={<FeesPayment />} />
          <Route path="feespayment/tuition" element={<TutionFee />} />
          <Route path="feespayment/hostel" element={<HostelFee />} />
          <Route path="feespayment/library" element={<LibraryFee />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
