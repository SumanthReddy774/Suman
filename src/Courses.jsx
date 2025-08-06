import { useState } from 'react';
import { FiSearch, FiBookOpen, FiBookmark, FiArrowLeft } from 'react-icons/fi';

const Courses = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);
  
  // Complete list of 11 courses with semester-wise subjects
  const courses = [
    { 
      name: "Computer Science and Engineering", 
      code: "CSE", 
      duration: "4 Years",
      semesters: [
        {
          name: "Semester 1",
          subjects: [
            "Mathematics I",
            "Physics",
            "Basic Electrical Engineering",
            "Programming in C",
            "Engineering Drawing"
          ]
        },
        {
          name: "Semester 2",
          subjects: [
            "Mathematics II",
            "Chemistry",
            "Basic Electronics",
            "Data Structures",
            "Digital Logic Design"
          ]
        },
        {
          name: "Semester 3",
          subjects: [
            "Discrete Mathematics",
            "Computer Organization",
            "Object Oriented Programming",
            "Database Systems",
            "Operating Systems"
          ]
        },
        {
          name: "Semester 4",
          subjects: [
            "Algorithm Design",
            "Computer Networks",
            "Software Engineering",
            "Microprocessors",
            "Theory of Computation"
          ]
        }
      ]
    },
    { 
      name: "AI & Data Science", 
      code: "AIDS", 
      duration: "4 Years",
      semesters: [
        {
          name: "Semester 1",
          subjects: [
            "Mathematics for AI",
            "Python Programming",
            "Statistics Fundamentals",
            "Discrete Mathematics",
            "Computer Fundamentals"
          ]
        },
        {
          name: "Semester 2",
          subjects: [
            "Linear Algebra",
            "Data Structures",
            "Probability Theory",
            "Database Systems",
            "Data Visualization"
          ]
        },
        {
          name: "Semester 3",
          subjects: [
            "Machine Learning",
            "Big Data Analytics",
            "Deep Learning",
            "Natural Language Processing",
            "Cloud Computing"
          ]
        }
      ]
    },
    { 
      name: "AI & Machine Learning", 
      code: "AIML", 
      duration: "4 Years",
      semesters: [
        {
          name: "Semester 1",
          subjects: [
            "Mathematics for ML",
            "Python Programming",
            "Statistics",
            "Computer Fundamentals",
            "Discrete Structures"
          ]
        },
        {
          name: "Semester 2",
          subjects: [
            "Linear Algebra",
            "Probability Theory",
            "Data Structures",
            "Algorithms",
            "Database Systems"
          ]
        },
        {
          name: "Semester 3",
          subjects: [
            "Machine Learning",
            "Deep Learning",
            "Neural Networks",
            "Computer Vision",
            "Natural Language Processing"
          ]
        }
      ]
    },
    { 
      name: "Artificial Intelligence", 
      code: "AI", 
      duration: "4 Years",
      semesters: [
        {
          name: "Semester 1",
          subjects: [
            "Mathematics for AI",
            "Python Programming",
            "Logic and Reasoning",
            "Computer Fundamentals",
            "Discrete Structures"
          ]
        },
        {
          name: "Semester 2",
          subjects: [
            "Knowledge Representation",
            "Search Algorithms",
            "Probability Theory",
            "Data Structures",
            "Cognitive Science"
          ]
        },
        {
          name: "Semester 3",
          subjects: [
            "Machine Learning",
            "Neural Networks",
            "Computer Vision",
            "Robotics",
            "Natural Language Processing"
          ]
        }
      ]
    },
    { 
      name: "Electronics And Communication Engineering", 
      code: "ECE", 
      duration: "4 Years",
      semesters: [
        {
          name: "Semester 1",
          subjects: [
            "Mathematics I",
            "Physics",
            "Basic Electrical Engineering",
            "Engineering Drawing",
            "Environmental Science"
          ]
        },
        {
          name: "Semester 2",
          subjects: [
            "Mathematics II",
            "Chemistry",
            "Electronic Devices",
            "Digital Electronics",
            "Circuit Theory"
          ]
        }
      ]
    },
    { 
      name: "Electrical And Electronics Engineering", 
      code: "EEE", 
      duration: "4 Years",
      semesters: [
        {
          name: "Semester 1",
          subjects: [
            "Mathematics I",
            "Physics",
            "Basic Electrical Engineering",
            "Engineering Drawing",
            "Environmental Science"
          ]
        },
        {
          name: "Semester 2",
          subjects: [
            "Mathematics II",
            "Chemistry",
            "Electronic Devices",
            "Digital Electronics",
            "Circuit Theory"
          ]
        }
      ]
    },
    { 
      name: "Electrical And Instrumentation Engineering", 
      code: "EIE", 
      duration: "4 Years",
      semesters: [
        {
          name: "Semester 1",
          subjects: [
            "Mathematics I",
            "Physics",
            "Basic Electrical Engineering",
            "Engineering Drawing",
            "Environmental Science"
          ]
        },
        {
          name: "Semester 2",
          subjects: [
            "Mathematics II",
            "Chemistry",
            "Electronic Devices",
            "Digital Electronics",
            "Circuit Theory"
          ]
        }
      ]
    },
    { 
      name: "Chemical Engineering", 
      code: "CHE", 
      duration: "4 Years",
      semesters: [
        {
          name: "Semester 1",
          subjects: [
            "Mathematics I",
            "Physics",
            "Basic Electrical Engineering",
            "Engineering Drawing",
            "Environmental Science"
          ]
        },
        {
          name: "Semester 2",
          subjects: [
            "Mathematics II",
            "Chemistry",
            "Organic Chemistry",
            "Physical Chemistry",
            "Material Science"
          ]
        }
      ]
    },
    { 
      name: "Bio Chemical Engineering", 
      code: "BCH", 
      duration: "4 Years",
      semesters: [
        {
          name: "Semester 1",
          subjects: [
            "Mathematics I",
            "Physics",
            "Basic Electrical Engineering",
            "Engineering Drawing",
            "Environmental Science"
          ]
        },
        {
          name: "Semester 2",
          subjects: [
            "Mathematics II",
            "Chemistry",
            "Organic Chemistry",
            "Physical Chemistry",
            "Material Science"
          ]
        }
      ]
    },
    { 
      name: "Mechanical Engineering", 
      code: "MECH", 
      duration: "4 Years",
      semesters: [
        {
          name: "Semester 1",
          subjects: [
            "Mathematics I",
            "Physics",
            "Basic Electrical Engineering",
            "Engineering Drawing",
            "Environmental Science"
          ]
        },
        {
          name: "Semester 2",
          subjects: [
            "Mathematics II",
            "Chemistry",
            "Thermodynamics",
            "Material Science",
            "Workshop Technology"
          ]
        }
      ]
    },
    { 
      name: "Civil Engineering", 
      code: "CIVIL", 
      duration: "4 Years",
      semesters: [
        {
          name: "Semester 1",
          subjects: [
            "Mathematics I",
            "Physics",
            "Basic Electrical Engineering",
            "Engineering Drawing",
            "Environmental Science"
          ]
        },
        {
          name: "Semester 2",
          subjects: [
            "Mathematics II",
            "Chemistry",
            "Surveying",
            "Building Materials",
            "Engineering Mechanics"
          ]
        }
      ]
    }
  ];

  const filteredCourses = courses.filter(course =>
    course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openCourseDetails = (course) => {
    setSelectedCourse(course);
  };

  const closeCourseDetails = () => {
    setSelectedCourse(null);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto min-h-screen">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 flex items-center">
            <FiBookOpen className="mr-3 text-blue-600" />
            {selectedCourse ? 'Course Details' : 'Available Courses'}
          </h2>
          <p className="text-gray-600 mt-2">
            {selectedCourse ? `Details for ${selectedCourse.name}` : 'Browse through all 11 courses offered by our university'}
          </p>
        </div>
        
        {selectedCourse ? (
          <button
            onClick={closeCourseDetails}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <FiArrowLeft />
            Back to Courses
          </button>
        ) : (
          <div className="relative w-full md:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search courses..."
              className="pl-10 w-full py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        )}
      </div>

      {/* Main Content Area */}
      {selectedCourse ? (
        /* Course Details View */
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-gray-800 flex items-center">
              <FiBookmark className="mr-2 text-blue-600" />
              {selectedCourse.name} ({selectedCourse.code})
            </h3>
            <div className="mt-4 flex flex-wrap gap-4">
              <div className="bg-blue-50 px-4 py-2 rounded-lg">
                <p className="text-sm text-gray-600">Duration</p>
                <p className="font-medium">{selectedCourse.duration}</p>
              </div>
              <div className="bg-blue-50 px-4 py-2 rounded-lg">
                <p className="text-sm text-gray-600">Total Semesters</p>
                <p className="font-medium">{selectedCourse.semesters.length}</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-4">Curriculum</h4>
            <div className="space-y-4">
              {selectedCourse.semesters.map((semester, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow">
                  <h5 className="text-lg font-medium text-gray-700 mb-3">{semester.name}</h5>
                  <ul className="space-y-3">
                    {semester.subjects.map((subject, subIndex) => (
                      <li key={subIndex} className="flex items-start">
                        <span className="bg-blue-100 text-blue-800 rounded-full p-1 mr-3 mt-1 flex-shrink-0">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </span>
                        <span className="text-gray-700">{subject}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Courses List View */
        <>
          {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                  onClick={() => openCourseDetails(course)}
                >
                  <div className="p-6">
                    <div className="flex justify-between items-start">
                      <h3 className="text-xl font-semibold text-gray-800">{course.name}</h3>
                      <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                        {course.code}
                      </span>
                    </div>
                    <p className="text-gray-500 mt-2">{course.duration}</p>
                    
                    <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                      <span className="text-sm text-gray-500">
                        {course.semesters.length} Semesters
                      </span>
                      <button 
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
                      >
                        View Details
                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <svg 
                className="mx-auto h-12 w-12 text-gray-400" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="mt-2 text-lg font-medium text-gray-900">No courses found</h3>
              <p className="mt-1 text-gray-500">
                {searchTerm ? 'Try a different search term' : 'No courses available at the moment'}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Courses;