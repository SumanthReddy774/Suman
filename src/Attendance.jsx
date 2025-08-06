import React from "react";

const attendanceData = {
  "Semester 1": [
    { subject: "Mathematics", attended: 40, total: 45 },
    { subject: "Physics", attended: 42, total: 45 },
    { subject: "Chemistry", attended: 45, total: 45 },
    { subject: "Engineering Graphics", attended: 38, total: 45 },
    { subject: "English", attended: 36, total: 45 },
    { subject: "Python", attended: 42, total: 45 },
  ],
  "Semester 2": [
    { subject: "Mathematics-II", attended: 45, total: 45 },
    { subject: "Physics", attended: 41, total: 45 },
    { subject: "English", attended: 42, total: 45 },
    { subject: "Basic Electrical and Instrumentation Engineering", attended: 42, total: 45 },
    { subject: "Circuit Analysis", attended: 38, total: 45 },
    { subject: "Electronic Devices", attended: 40, total: 45 },
  ],
  "Semester 3": [
    { subject: "Linear Algebra and Partial Differential Equations", attended: 44, total: 45 },
    { subject: "Fundamentals of Data Structures in C", attended: 40, total: 45 },
    { subject: "Signals And Systems", attended: 42, total: 45 },
    { subject: "Electronic Circuits-I", attended: 40, total: 45 },
    { subject: "Control Systems And Engineering", attended: 40, total: 45 },
    { subject: "Digital Electronics", attended: 40, total: 45 },
  ],
  "Semester 4": [
    { subject: "Linear Integrated Circuits", attended: 34, total: 45 },
    { subject: "Probability And Random Processes", attended: 39, total: 45 },
    { subject: "Electronic Circuits-II", attended: 39, total: 45 },
    { subject: "Electro Magnetic Fields", attended: 39, total: 45 },
    { subject: "Environmental Science And Studies", attended: 39, total: 45 },
    { subject: "Linear Integrated Circuits", attended: 39, total: 45 },
  ],
  "Semester 5": [
    { subject: "Digital Communication", attended: 42, total: 45 },
    { subject: "Discrete Time Signal Processing", attended: 41, total: 45 },
    { subject: "Computer Architecture And Organization", attended: 34, total: 45 },
    { subject: "Communication Networks", attended: 42, total: 45 },
    { subject: "Total Quality Management", attended: 39, total: 45 },
    { subject: "Basics Of BioMedical Instrumentation", attended: 36, total: 45 },
  ],
  "Semester 6": [
    { subject: "Microprocessors And MicroControllers", attended: 40, total: 45 },
    { subject: "Wireless Communication", attended: 43, total: 45 },
    { subject: "Wireless Networks", attended: 34, total: 45 },
    { subject: "Principles Of Management", attended: 37, total: 45 },
    { subject: "Transmission Lines And RF Systems", attended: 45, total: 45 },
    { subject: "VLSI", attended: 33, total: 45 },
  ],
  "Semester 7": [
    { subject: "Antennas And MicroWave Engineering", attended: 42, total: 45 },
    { subject: "Optical Communication", attended: 38, total: 45 },
    { subject: "Adhoc And Wireless Sensor Networks", attended: 35, total: 45 },
    { subject: "Hospital Management", attended: 39, total: 45 },
    { subject: "Embedded And Real Time Systems", attended: 41, total: 45 },
  ],
  "Semester 8": [
    { subject: "Project Work", attended: 45, total: 45 },
    { subject: "Satellite Communication", attended: 44, total: 45 },
    { subject: "Professional Ethics", attended: 42, total: 45 },
  ],
};

const Attendance = () => {
  // Light color scheme
  const colorScheme = {
    excellent: { bg: "bg-green-50", text: "text-green-700", progress: "bg-green-300" },
    safe: { bg: "bg-blue-50", text: "text-blue-700", progress: "bg-blue-300" },
    warning: { bg: "bg-yellow-50", text: "text-yellow-700", progress: "bg-yellow-300" },
    danger: { bg: "bg-red-50", text: "text-red-700", progress: "bg-red-300" },
    header: { bg: "bg-gray-100", text: "text-gray-800" }
  };

  // Soft pastel semester colors
  const semesterColors = [
    "bg-blue-100 text-blue-800",
    "bg-purple-100 text-purple-800",
    "bg-green-100 text-green-800",
    "bg-yellow-100 text-yellow-800",
    "bg-pink-100 text-pink-800",
    "bg-indigo-100 text-indigo-800",
    "bg-teal-100 text-teal-800",
    "bg-orange-100 text-orange-800"
  ];

  const getAttendanceStatus = (percentage) => {
    if (percentage >= 85) return "excellent";
    if (percentage >= 75) return "safe";
    if (percentage >= 65) return "warning";
    return "danger";
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
          📊 Attendance Overview
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(attendanceData).map(([semester, subjects], semIndex) => (
            <div key={semester} className="rounded-lg overflow-hidden shadow-sm border border-gray-200 bg-white">
              <div className={`${semesterColors[semIndex % semesterColors.length]} px-4 py-3 font-semibold`}>
                {semester}
              </div>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className={colorScheme.header.bg}>
                    <tr>
                      <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Subject</th>
                      <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Attended</th>
                      <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Total</th>
                      <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">%</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {subjects.map((item, index) => {
                      const percentage = Math.round((item.attended / item.total) * 100);
                      const status = getAttendanceStatus(percentage);
                      const statusColors = colorScheme[status];
                      
                      return (
                        <tr key={index} className={statusColors.bg}>
                          <td className="px-4 py-2 text-sm text-gray-800">{item.subject}</td>
                          <td className="px-4 py-2 text-sm text-gray-700">{item.attended}</td>
                          <td className="px-4 py-2 text-sm text-gray-700">{item.total}</td>
                          <td className={`px-4 py-2 text-sm font-medium ${statusColors.text}`}>
                            <div className="flex items-center">
                              <span className="mr-2">{percentage}%</span>
                              <div className="w-12 bg-gray-200 rounded-full h-1.5">
                                <div 
                                  className={`h-1.5 rounded-full ${statusColors.progress}`}
                                  style={{ width: `${percentage}%` }}
                                ></div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-white rounded-lg border border-gray-200">
          <h3 className="text-lg font-medium text-gray-800 mb-3">Attendance Key</h3>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-300 rounded-full mr-2"></div>
              <span className="text-sm text-gray-700">85%+ (Excellent)</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-300 rounded-full mr-2"></div>
              <span className="text-sm text-gray-700">75-84% (Safe)</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-yellow-300 rounded-full mr-2"></div>
              <span className="text-sm text-gray-700">65-74% (Warning)</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-300 rounded-full mr-2"></div>
              <span className="text-sm text-gray-700">Below 65% (Danger)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Attendance;