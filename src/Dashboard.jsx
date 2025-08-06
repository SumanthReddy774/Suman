import { useEffect, useState } from "react";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { TbLogout2 } from "react-icons/tb";
import { CgProfile } from "react-icons/cg";
import { MdSchool, MdAssignment, MdEvent, MdLibraryBooks, MdAnnouncement } from "react-icons/md";
import { FiSettings } from "react-icons/fi";
import { CiSettings } from "react-icons/ci";
import { IoMdTime } from "react-icons/io";
import { FaCalendarAlt, FaRegCalendarCheck } from "react-icons/fa";

const Dashboard = () => {
  const [username, setUsername] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [photoUrl, setPhotoUrl] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Sample data for dashboard
  const [todayAssignments, setTodayAssignments] = useState([
    { id: 1, subject: "Data Structures", due: "Today 5:00 PM", status: "Pending" },
    { id: 2, subject: "Algorithms", due: "Today 11:59 PM", status: "Pending" },
  ]);

  const [upcomingEvents, setUpcomingEvents] = useState([
    { 
      id: 1, 
      title: "Seminar on AI", 
      time: "3:00 PM - 4:30 PM", 
      date: "2023-11-15",
      location: "Auditorium",
      type: "academic",
      organizer: "Computer Science Department",
      description: "Guest lecture by Dr. Jane Smith on recent advances in AI",
      registrationRequired: true
    },
    { 
      id: 2, 
      title: "Sports Day", 
      time: "All day", 
      date: "2023-11-20",
      location: "Sports Complex",
      type: "sports",
      organizer: "Sports Committee",
      description: "Annual sports day with various competitions",
      registrationRequired: false
    },
    { 
      id: 3, 
      title: "Cultural Fest", 
      time: "10:00 AM - 8:00 PM", 
      date: "2023-11-25",
      location: "Main Ground",
      type: "cultural",
      organizer: "Student Council",
      description: "Annual cultural festival with performances and food stalls",
      registrationRequired: true
    },
  ]);

  const [timetable, setTimetable] = useState([
    { time: "9:00 AM - 10:30 AM", subject: "Database Systems", faculty: "Dr. Smith" },
    { time: "11:00 AM - 12:30 PM", subject: "Operating Systems", faculty: "Dr. Johnson" },
    { time: "2:00 PM - 3:30 PM", subject: "Computer Networks", faculty: "Dr. Williams" },
  ]);

  const [recentGrades, setRecentGrades] = useState([
    { subject: "Mathematics", grade: "A", marks: "92/100" },
    { subject: "Physics", grade: "B+", marks: "85/100" },
  ]);

  const [announcements, setAnnouncements] = useState([
    { 
      id: 1, 
      title: "Holiday Notice", 
      content: "College will remain closed on 15th Nov", 
      date: "2 days ago",
      priority: "info",
      isNew: true
    },
    { 
      id: 2, 
      title: "Exam Schedule", 
      content: "Semester exams starting from 1st Dec", 
      date: "1 week ago",
      priority: "urgent",
      isNew: true
    },
    { 
      id: 3, 
      title: "Library Hours", 
      content: "Extended hours during exam period", 
      date: "3 days ago",
      priority: "normal",
      isNew: false
    },
  ]);

  useEffect(() => {
    const storedName = localStorage.getItem("studentUsername");
    const storedPhoto = localStorage.getItem("studentPhoto");

    setUsername(storedName || "Student");
    setPhotoUrl(
      storedPhoto ||
      "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=500&q=80"
    );
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("studentUsername");
    localStorage.removeItem("studentPhoto");
    localStorage.removeItem("studentEmail");
    navigate("/");
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const markAssignmentComplete = (id) => {
    setTodayAssignments(todayAssignments.filter(assignment => assignment.id !== id));
  };

  const registerForEvent = (id) => {
    setUpcomingEvents(upcomingEvents.map(event => 
      event.id === id ? { ...event, registered: true } : event
    ));
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'urgent': return 'border-red-500';
      case 'info': return 'border-blue-500';
      default: return 'border-green-500';
    }
  };

  const getPriorityBadge = (priority) => {
    switch(priority) {
      case 'urgent': return 'bg-red-100 text-red-800';
      case 'info': return 'bg-blue-100 text-blue-800';
      default: return 'bg-green-100 text-green-800';
    }
  };

  const getPriorityText = (priority) => {
    switch(priority) {
      case 'urgent': return 'Important';
      case 'info': return 'New';
      default: return '';
    }
  };

  const getEventTypeColor = (type) => {
    switch(type) {
      case 'academic': return 'bg-blue-100 text-blue-800';
      case 'sports': return 'bg-green-100 text-green-800';
      case 'cultural': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatEventDate = (dateString) => {
    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Navbar - Fixed and responsive */}
      <nav className="bg-blue-900 text-white flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 shadow-md fixed w-full z-30">
        <div className="flex items-center space-x-2 sm:space-x-4">
          {/* Mobile menu button */}
          <button 
            onClick={toggleSidebar}
            className="sm:hidden text-white mr-2 focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          
          <img src="/annalogo.png" alt="Anna University Logo" className="w-8 h-8 sm:w-12 sm:h-12" />
          <h1 className="text-lg sm:text-2xl font-bold">Anna University</h1>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-4">
          {/* Profile Icon with Photo */}
          <div className="relative">
            <button onClick={toggleMenu}>
              <img
                src={photoUrl}
                alt="Profile"
                className="w-7 h-7 sm:w-9 sm:h-9 rounded-full object-cover border-2 border-white shadow"
              />
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border rounded shadow-lg z-10">
                <Link
                  to="/dashboard/profile"
                  className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100"
                  onClick={() => setMenuOpen(false)}
                >
                  <CgProfile className="mr-2" /> Profile
                </Link>
                <Link
                  to="/dashboard/settings"
                  className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100"
                  onClick={() => setMenuOpen(false)}
                >
                  <FiSettings className="mr-2" /> Settings
                </Link>
              </div>
            )}
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="flex bg-red-500 hover:bg-red-600 text-white px-2 sm:px-4 py-1 sm:py-2 rounded text-sm sm:text-base"
          >
            <TbLogout2 className="mt-0.5 sm:mt-1 mr-1 sm:mr-2" />
            Logout
          </button>
        </div>
      </nav>

      {/* Body - Adjusted for responsive layout */}
      <div className="flex flex-1 pt-14 sm:pt-16">
        {/* Sidebar - Responsive with mobile toggle */}
        <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} sm:translate-x-0 w-64 bg-white border-r border-gray-200 shadow-lg p-6 fixed h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-4rem)] overflow-y-auto transition-transform duration-300 ease-in-out z-20`}>
          <nav className="space-y-4">
            <Link 
              to="/dashboard" 
              className="block text-gray-700 hover:text-blue-700 font-medium"
              onClick={() => setSidebarOpen(false)}
            >
              🏠 Dashboard
            </Link>
            <Link 
              to="/dashboard/courses" 
              className="block text-gray-700 hover:text-blue-700 font-medium"
              onClick={() => setSidebarOpen(false)}
            >
              📘 Courses
            </Link>
            <Link 
              to="/dashboard/subjects" 
              className="block text-gray-700 hover:text-blue-700 font-medium"
              onClick={() => setSidebarOpen(false)}
            >
              📘 Subjects
            </Link>
            <Link 
              to="/dashboard/timetable" 
              className="block text-gray-700 hover:text-blue-700 font-medium"
              onClick={() => setSidebarOpen(false)}
            >
              🗓 TimeTable
            </Link>
            <Link 
              to="/dashboard/assignments" 
              className="block text-gray-700 hover:text-blue-700 font-medium"
              onClick={() => setSidebarOpen(false)}
            >
              📝 Assignments
            </Link>
            <Link 
              to="/dashboard/events" 
              className="block text-gray-700 hover:text-blue-700 font-medium"
              onClick={() => setSidebarOpen(false)}
            >
              🎉 Events
            </Link>
            <Link 
              to="/dashboard/library" 
              className="block text-gray-700 hover:text-blue-700 font-medium"
              onClick={() => setSidebarOpen(false)}
            >
              📚 Library
            </Link>
            <Link 
              to="/dashboard/attendance" 
              className="block text-gray-700 hover:text-blue-700 font-medium"
              onClick={() => setSidebarOpen(false)}
            >
              🧾 Attendance
            </Link>
            <Link 
              to="/dashboard/exams" 
              className="block text-gray-700 hover:text-blue-700 font-medium"
              onClick={() => setSidebarOpen(false)}
            >
              📝 Exam Section
            </Link>
            <Link 
              to="/dashboard/announcements" 
              className="block text-gray-700 hover:text-blue-700 font-medium"
              onClick={() => setSidebarOpen(false)}
            >
              📢 Announcements
            </Link>

            {/* Fees Payment */}
            <div>
              <div className="text-gray-700 font-medium">💰 Fees Payment</div>
              <div className="ml-4 mt-2 space-y-2">
                <Link 
                  to="/dashboard/feespayment/tuition" 
                  className="block text-gray-600 hover:text-blue-600"
                  onClick={() => setSidebarOpen(false)}
                >
                  • Tuition Fee
                </Link>
                <Link 
                  to="/dashboard/feespayment/hostel" 
                  className="block text-gray-600 hover:text-blue-600"
                  onClick={() => setSidebarOpen(false)}
                >
                  • Hostel Fee
                </Link>
                <Link 
                  to="/dashboard/feespayment/library" 
                  className="block text-gray-600 hover:text-blue-600"
                  onClick={() => setSidebarOpen(false)}
                >
                  • Library Fee
                </Link>
              </div>
            </div>

            <Link 
              to="/dashboard/cgpa" 
              className="flex text-gray-700 hover:text-blue-700 font-medium"
              onClick={() => setSidebarOpen(false)}
            >
              <MdSchool className="mt-1.5 mr-2" /> My CGPA
            </Link>
            <Link 
              to="/dashboard/profile" 
              className="flex text-gray-700 hover:text-blue-700 font-medium"
              onClick={() => setSidebarOpen(false)}
            >
              <CgProfile className="mt-1.5 mr-2" /> Profile
            </Link>
            <Link 
              to="/dashboard/settings" 
              className="flex text-gray-700 hover:text-blue-700 font-medium"
              onClick={() => setSidebarOpen(false)}
            >
              <CiSettings className="mt-1.5 mr-2" /> Settings
            </Link>
          </nav>
        </aside>

        {/* Overlay for mobile sidebar */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-10 sm:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content - Responsive margins */}
        <main className="flex-1 p-4 sm:p-6 ml-0 sm:ml-64 mt-0 sm:mt-4">
          {location.pathname === "/dashboard" ? (
            <div className="space-y-6">
              {/* Welcome Banner */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6 rounded-lg shadow-lg">
                <h2 className="text-2xl sm:text-3xl font-bold mb-2">Welcome back, {username}! 👋</h2>
                <p className="text-blue-100">Here's what's happening today</p>
              </div>

              {/* Dashboard Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Today's Assignments */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold flex items-center">
                      <MdAssignment className="mr-2 text-blue-600" /> Today's Assignments
                    </h3>
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                      {todayAssignments.length} due
                    </span>
                  </div>
                  
                  {todayAssignments.length > 0 ? (
                    <ul className="space-y-3">
                      {todayAssignments.map((assignment) => (
                        <li key={assignment.id} className="border-b pb-3 last:border-0">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-medium">{assignment.subject}</h4>
                              <p className="text-sm text-gray-500">Due: {assignment.due}</p>
                            </div>
                            <button 
                              onClick={() => markAssignmentComplete(assignment.id)}
                              className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded hover:bg-green-200"
                            >
                              Mark Done
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-gray-500">No assignments due today!</p>
                  )}
                  
                  <Link 
                    to="/dashboard/assignments" 
                    className="mt-4 inline-block text-sm text-blue-600 hover:text-blue-800 font-medium"
                  >
                    View all assignments →
                  </Link>
                </div>

                {/* Upcoming Events - Enhanced Section */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold flex items-center">
                      <MdEvent className="mr-2 text-purple-600" /> Upcoming Events
                    </h3>
                    <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">
                      {upcomingEvents.length} events
                    </span>
                  </div>
                  
                  <div className="space-y-4">
                    {upcomingEvents.slice(0, 2).map((event) => (
                      <div key={event.id} className="border rounded-lg p-3 hover:shadow transition-shadow">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium">{event.title}</h4>
                            <div className="flex items-center text-sm text-gray-500 mt-1">
                              <FaCalendarAlt className="mr-1" />
                              {formatEventDate(event.date)} • {event.time}
                            </div>
                            <p className="text-sm text-gray-500 mt-1">📍 {event.location}</p>
                          </div>
                          <span className={`text-xs px-2 py-1 rounded-full ${getEventTypeColor(event.type)}`}>
                            {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                          </span>
                        </div>
                        
                        {event.registrationRequired && (
                          <div className="mt-2">
                            {event.registered ? (
                              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full flex items-center">
                                <FaRegCalendarCheck className="mr-1" /> Registered
                              </span>
                            ) : (
                              <button 
                                onClick={() => registerForEvent(event.id)}
                                className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded hover:bg-purple-200"
                              >
                                Register Now
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  
                  <Link 
                    to="/dashboard/events" 
                    className="mt-4 inline-block text-sm text-purple-600 hover:text-purple-800 font-medium"
                  >
                    View all events →
                  </Link>
                </div>

                {/* Today's Timetable */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-semibold flex items-center mb-4">
                    <IoMdTime className="mr-2 text-green-600" /> Today's Schedule
                  </h3>
                  
                  <ul className="space-y-3">
                    {timetable.map((item, index) => (
                      <li key={index} className="border-b pb-3 last:border-0">
                        <div className="flex justify-between">
                          <span className="font-medium">{item.subject}</span>
                          <span className="text-sm text-gray-500">{item.time}</span>
                        </div>
                        <p className="text-sm text-gray-500">👨‍🏫 {item.faculty}</p>
                      </li>
                    ))}
                  </ul>
                  
                  <Link 
                    to="/dashboard/timetable" 
                    className="mt-4 inline-block text-sm text-green-600 hover:text-green-800 font-medium"
                  >
                    View full timetable →
                  </Link>
                </div>

                {/* Recent Grades */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-semibold flex items-center mb-4">
                    <MdSchool className="mr-2 text-yellow-600" /> Recent Grades
                  </h3>
                  
                  <div className="overflow-x-auto">
                    <table className="min-w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-2">Subject</th>
                          <th className="text-left py-2">Grade</th>
                          <th className="text-left py-2">Marks</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentGrades.map((grade, index) => (
                          <tr key={index} className="border-b last:border-0">
                            <td className="py-2">{grade.subject}</td>
                            <td className="py-2">
                              <span className={`px-2 py-1 rounded-full text-xs ${
                                grade.grade === 'A' ? 'bg-green-100 text-green-800' :
                                grade.grade.startsWith('B') ? 'bg-blue-100 text-blue-800' :
                                'bg-yellow-100 text-yellow-800'
                              }`}>
                                {grade.grade}
                              </span>
                            </td>
                            <td className="py-2">{grade.marks}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  
                  <Link 
                    to="/dashboard/cgpa" 
                    className="mt-4 inline-block text-sm text-yellow-600 hover:text-yellow-800 font-medium"
                  >
                    View all results →
                  </Link>
                </div>

                {/* Announcements */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold flex items-center">
                      <MdAnnouncement className="mr-2 text-orange-600" /> Latest Announcements
                    </h3>
                    <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">
                      {announcements.filter(a => a.isNew).length} new
                    </span>
                  </div>
                  
                  <div className="space-y-4">
                    {announcements.map(announcement => (
                      <div 
                        key={announcement.id} 
                        className={`border-l-4 ${getPriorityColor(announcement.priority)} pl-4 py-2`}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium">{announcement.title}</h4>
                            <p className="text-sm text-gray-500">{announcement.content}</p>
                          </div>
                          {announcement.priority !== 'normal' && (
                            <span className={`text-xs px-2 py-0.5 rounded-full ${getPriorityBadge(announcement.priority)}`}>
                              {getPriorityText(announcement.priority)}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-400 mt-1">Posted: {announcement.date}</p>
                      </div>
                    ))}
                  </div>
                  
                  <Link 
                    to="/dashboard/announcements" 
                    className="mt-4 inline-block text-sm text-orange-600 hover:text-orange-800 font-medium"
                  >
                    View all announcements →
                  </Link>
                </div>

                {/* Quick Links */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <Link 
                      to="/dashboard/library" 
                      className="p-3 bg-blue-50 rounded-lg hover:bg-blue-100 flex flex-col items-center text-center"
                    >
                      <MdLibraryBooks className="text-2xl text-blue-600 mb-2" />
                      <span>Library</span>
                    </Link>
                    
                    <Link 
                      to="/dashboard/events" 
                      className="p-3 bg-purple-50 rounded-lg hover:bg-purple-100 flex flex-col items-center text-center"
                    >
                      <MdEvent className="text-2xl text-purple-600 mb-2" />
                      <span>Events</span>
                    </Link>
                    
                    <Link 
                      to="/dashboard/cgpa" 
                      className="p-3 bg-yellow-50 rounded-lg hover:bg-yellow-100 flex flex-col items-center text-center"
                    >
                      <MdSchool className="text-2xl text-yellow-600 mb-2" />
                      <span>CGPA</span>
                    </Link>
                    
                    <Link 
                      to="/dashboard/feespayment" 
                      className="p-3 bg-green-50 rounded-lg hover:bg-green-100 flex flex-col items-center text-center"
                    >
                      <MdEvent className="text-2xl text-green-600 mb-2" />
                      <span>Pay Fees</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <Outlet />
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;