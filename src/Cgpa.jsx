import React from "react";

const semesterData = [
  {
    semester: "Semester 1",
    grades: [
      { subject: "Mathematics I", marks: 97 },
      { subject: "Physics", marks: 88 },
      { subject: "Chemistry", marks: 72 },
      { subject: "English", marks: 82 },
      { subject: "Python", marks: 65 },
      { subject: "Engineering Graphics", marks: 78 },
    ],
  },
  {
    semester: "Semester 2",
    grades: [
      { subject: "Mathematics II", marks: 100 },
      { subject: "Physics", marks: 100 },
      { subject: "Basic Electrical And Instrumentation Engineering", marks: 100 },
      { subject: "English", marks: 100 },
      { subject: "Circuit Analysis", marks: 100 },
      { subject: "Electronic Devices", marks: 100 },
    ],
  },
  {
    semester: "Semester 3",
    grades: [
      { subject: "Fundamentals Of Data Structures in C", marks: 88 },
      { subject: "Linear Algebra And Random Processes", marks: 91 },
      { subject: "Electronic Circuits-I", marks: 82 },
      { subject: "Digital Electronics", marks: 99 },
      { subject: "Signals And Systems", marks: 83 },
      { subject: "Control Systems And Engineering", marks: 81 },
    ],
  },
  {
    semester: "Semester 4",
    grades: [
      { subject: "Probability And Random Processes", marks: 96 },
      { subject: "Electronic Circuits-II", marks: 85 },
      { subject: "Electro Magnetic Fields", marks: 99 },
      { subject: "Communication Theory", marks: 88 },
      { subject: "Linear Integrated Circuits", marks: 91 },
      { subject: "Environmental Science And Studies", marks: 95 },
    ],
  },
  {
    semester: "Semester 5",
    grades: [
      { subject: "Digital Communication", marks: 96 },
      { subject: "Discrete Time Signal Processing", marks: 98 },
      { subject: "Total Quality Management", marks: 99 },
      { subject: "Basics Of Bio Medical Instrumentation", marks: 87 },
      { subject: "Communication Networks", marks: 95 },
      { subject: "Computer Architecture And Organization", marks: 90 },
    ],
  },
  {
    semester: "Semester 6",
    grades: [
      { subject: "VLSI", marks: 75 },
      { subject: "Wireless Communication", marks: 85 },
      { subject: "Wireless Networks", marks: 74 },
      { subject: "Transmission Lines And RF Systems", marks: 92 },
      { subject: "Microprocessors And MicroControllers", marks: 85 },
      { subject: "Principles Of Management", marks: 74 },
    ],
  },
  {
    semester: "Semester 7",
    grades: [
      { subject: "Antennas And Microwave Engineering", marks: 85 },
      { subject: "Adhoc And Wireless Sensor Networks", marks: 89 },
      { subject: "Hospital Management", marks: 76 },
      { subject: "Optical Communication", marks: 84 },
      { subject: "Embedded And Real Time Systems", marks: 91 },
    ],
  },
  {
    semester: "Semester 8",
    grades: [
      { subject: "Project Work", marks: 100 },
      { subject: "Satellite Communication", marks: 96 },
      { subject: "Professional Ethics", marks: 89 },
    ],
  },
];

const getGrade = (marks) => {
  if (marks >= 91) return "O";
  if (marks >= 81) return "A+";
  if (marks >= 71) return "A";
  if (marks >= 61) return "B+";
  if (marks >= 51) return "B";
  return "F";
};

const getGradeColor = (grade) => {
  switch(grade) {
    case "O": return "text-purple-600";
    case "A+": return "text-green-600";
    case "A": return "text-blue-600";
    case "B+": return "text-yellow-600";
    case "B": return "text-orange-600";
    default: return "text-red-600";
  }
};

const Cgpa = () => {
  const semesterWithCgpa = semesterData.map((sem) => {
    const totalMarks = sem.grades.reduce((acc, curr) => acc + curr.marks, 0);
    const maxMarks = sem.grades.length * 100;
    const percentage = (totalMarks / maxMarks) * 100;
    const cgpa = (percentage / 10).toFixed(2);
    return { ...sem, cgpa, percentage: percentage.toFixed(2) };
  });

  const overallCgpa = (
    semesterWithCgpa.reduce((acc, curr) => acc + parseFloat(curr.cgpa), 0) / semesterWithCgpa.length
  ).toFixed(2);

  // Calculate overall percentage
  const overallPercentage = (overallCgpa * 10).toFixed(2);

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-800 to-blue-600 p-6 text-white">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">📊 Academic Performance</h1>
          <div className="flex flex-wrap items-center justify-between">
            <div className="mb-4 sm:mb-0">
              <p className="text-sm sm:text-base opacity-90">Student: {localStorage.getItem("studentUsername") || "Student"}</p>
              <p className="text-sm sm:text-base opacity-90">Course: B.Tech Computer Science</p>
            </div>
            <div >
              <p className="text-lg sm:text-xl font-bold">Overall CGPA: {overallCgpa}</p>
              <p className="text-sm">Percentage: {overallPercentage}%</p>
            </div>
          </div>
        </div>

        {/* Semester Cards */}
        <div className="p-4 sm:p-6">
          {semesterWithCgpa.map((sem, index) => (
            <div key={index} className="mb-6 last:mb-0 border border-gray-200 rounded-lg overflow-hidden shadow-sm">
              {/* Semester Header */}
              <div className="bg-blue-100 px-4 py-3 flex flex-wrap items-center justify-between">
                <h2 className="text-lg sm:text-xl font-semibold text-blue-800">
                  {sem.semester}
                </h2>
                <div className="flex space-x-4 mt-2 sm:mt-0">
                  <span className="bg-white px-3 py-1 rounded-full text-sm font-medium">
                    CGPA: {sem.cgpa}
                  </span>
                  <span className="bg-white px-3 py-1 rounded-full text-sm font-medium">
                    Percentage: {sem.percentage}%
                  </span>
                </div>
              </div>

              {/* Subjects Table */}
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Subject
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Marks
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Grade
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {sem.grades.map((item, idx) => {
                      const grade = getGrade(item.marks);
                      const gradeColor = getGradeColor(grade);
                      const passed = item.marks >= 50;
                      return (
                        <tr key={idx} className="hover:bg-gray-50">
                          <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                            {item.subject}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                            {item.marks}/100
                          </td>
                          <td className={`px-4 py-3 whitespace-nowrap text-sm font-bold ${gradeColor}`}>
                            {grade}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <span className={`px-2 py-1 text-xs rounded-full font-semibold ${
                              passed ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                            }`}>
                              {passed ? "Passed" : "Failed"}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          {/* Overall Summary */}
          <div className="mt-8 bg-blue-50 p-4 rounded-lg border border-blue-200">
            <div className="flex flex-wrap items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-blue-800">Final Result</h3>
                <p className="text-sm text-gray-600">Based on all semesters</p>
              </div>
              <div className="mt-4 sm:mt-0">
                <div className="text-3xl font-bold text-blue-900">{overallCgpa} CGPA</div>
                <div className="text-sm text-center text-gray-600">({overallPercentage}%)</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cgpa;