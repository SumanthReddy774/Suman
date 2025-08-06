const Subjects = () => {
  const courseList = [
    { id: 1, title: "Data Structures", department: "CSE", instructor: "Dr. Arul" },
    { id: 2, title: "Operating Systems", department: "CSE", instructor: "Dr. Kamal" },
    { id: 3, title: "DBMS", department: "CSE", instructor: "Dr. Priya" },
    { id: 4, title: "Electronic circuits", department: "ECE", instructor: "Dr. Jansi Rani" },
    { id: 5, title: "Microprocessors and Micro Controllers", department: "ECE", instructor: "Dr. Ashok Kumar" },
    { id: 6, title: "Signals And Systems", department: "ECE", instructor: "Dr. Arun" },
    { id: 7, title: "Digital Signal Processing", department: "ECE", instructor: "Dr. Prathipa" },
    { id: 8, title: "Electronic Devices", department: "ECE", instructor: "Dr. Arul Kumar" },
    { id: 9, title: "Communication Networks", department: "ECE", instructor: "Dr. Navarajan" },
  ];

  // Color mapping for departments
  const departmentColors = {
    CSE: { bg: 'bg-indigo-100', text: 'text-indigo-800', border: 'border-indigo-200' },
    ECE: { bg: 'bg-teal-100', text: 'text-teal-800', border: 'border-teal-200' }
  };

  // Color mapping for cards
  const cardColors = [
    'bg-gradient-to-br from-blue-50 to-blue-100',
    'bg-gradient-to-br from-purple-50 to-purple-100',
    'bg-gradient-to-br from-cyan-50 to-cyan-100',
    'bg-gradient-to-br from-emerald-50 to-emerald-100',
    'bg-gradient-to-br from-amber-50 to-amber-100',
    'bg-gradient-to-br from-fuchsia-50 to-fuchsia-100',
    'bg-gradient-to-br from-rose-50 to-rose-100',
    'bg-gradient-to-br from-violet-50 to-violet-100',
    'bg-gradient-to-br from-sky-50 to-sky-100',
  ];

  return (
    <div className="p-6 bg-gradient-to-b from-gray-50 to-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
          📘 Your Subjects
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courseList.map((course, index) => (
            <div
              key={course.id}
              className={`${cardColors[index % cardColors.length]} p-6 rounded-2xl shadow-lg border ${departmentColors[course.department].border} hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
            >
              <div className="flex items-start mb-4">
                <div className={`${departmentColors[course.department].bg} ${departmentColors[course.department].text} px-3 py-1 rounded-full text-xs font-bold`}>
                  {course.department}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {course.title}
              </h3>
              
              <div className="space-y-2">
                <p className="flex items-center text-gray-700">
                  <svg className="w-4 h-4 mr-2 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span className="font-semibold text-gray-600">Instructor:</span> 
                  <span className="ml-1 font-medium text-gray-800">{course.instructor}</span>
                </p>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-200 flex justify-end">
                <span className="text-xs font-medium px-2 py-1 rounded bg-white bg-opacity-70 text-gray-600 shadow-sm">
                  #{course.id.toString().padStart(2, '0')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Subjects;