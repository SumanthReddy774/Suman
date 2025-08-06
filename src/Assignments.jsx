import { useState } from "react";

const Assignments = () => {
  const [assignments, setAssignments] = useState([
    {
      id: 1,
      title: "Math Assignment 1",
      subject: "Mathematics",
      dueDate: "2023-06-15",
      status: "Pending",
      description: "Solve all problems from Chapter 3 and 4",
    },
    {
      id: 2,
      title: "Physics Lab Report",
      subject: "Physics",
      dueDate: "2023-06-18",
      status: "Submitted",
      description: "Write a complete report on the pendulum experiment",
    },
    {
      id: 3,
      title: "Database Design Project",
      subject: "Computer Science",
      dueDate: "2023-06-22",
      status: "In Progress",
      description: "Design a database schema for library management system",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All Subjects");
  const [selectedStatus, setSelectedStatus] = useState("All Status");
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submissionText, setSubmissionText] = useState("");

  const statusColors = {
    Pending: "bg-yellow-100 text-yellow-800",
    Submitted: "bg-green-100 text-green-800",
    "In Progress": "bg-blue-100 text-blue-800",
    Late: "bg-red-100 text-red-800",
  };

  const filteredAssignments = assignments.filter((assignment) => {
    const matchesSearch = assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = selectedSubject === "All Subjects" || 
                          assignment.subject === selectedSubject;
    const matchesStatus = selectedStatus === "All Status" || 
                         assignment.status === selectedStatus;
    
    return matchesSearch && matchesSubject && matchesStatus;
  });

  const handleSubmitAssignment = (assignmentId) => {
    const assignment = assignments.find(a => a.id === assignmentId);
    setSelectedAssignment(assignment);
    setShowSubmitModal(true);
  };

  const confirmSubmission = () => {
    setAssignments(assignments.map(assignment => 
      assignment.id === selectedAssignment.id 
        ? { ...assignment, status: "Submitted" } 
        : assignment
    ));
    setShowSubmitModal(false);
    setSubmissionText("");
  };

  const clearAllFilters = () => {
    setSearchTerm("");
    setSelectedSubject("All Subjects");
    setSelectedStatus("All Status");
  };

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto">
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-800 to-blue-600 p-6 text-white">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">📝 Assignments</h1>
          <p className="text-sm sm:text-base opacity-90">
            View and manage all your upcoming assignments
          </p>
        </div>

        {/* Content Section */}
        <div className="p-4 sm:p-6">
          {/* Assignment Filters */}
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search assignments..."
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <svg
                className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <div className="grid grid-cols-2 gap-2 w-full sm:w-auto sm:flex sm:space-x-2">
              <select 
                className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm w-full"
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
              >
                <option>All Subjects</option>
                <option>Mathematics</option>
                <option>Physics</option>
                <option>Computer Science</option>
              </select>
              <select 
                className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm w-full"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option>All Status</option>
                <option>Pending</option>
                <option>In Progress</option>
                <option>Submitted</option>
              </select>
            </div>
          </div>

          {/* Assignments List - Desktop */}
          <div className="overflow-x-auto hidden sm:block">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Assignment
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Subject
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Due Date
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredAssignments.map((assignment) => (
                  <tr key={assignment.id} className="hover:bg-gray-50">
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">
                        {assignment.title}
                      </div>
                      <div className="text-sm text-gray-500 line-clamp-1">
                        {assignment.description}
                      </div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                      {assignment.subject}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(assignment.dueDate).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${
                          statusColors[assignment.status]
                        }`}
                      >
                        {assignment.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                      <button 
                        className="text-blue-600 hover:text-blue-900 mr-3 px-2 py-1 rounded hover:bg-blue-50"
                        onClick={() => setSelectedAssignment(assignment)}
                      >
                        View
                      </button>
                      {assignment.status !== "Submitted" && (
                        <button 
                          className="text-green-600 hover:text-green-900 px-2 py-1 rounded hover:bg-green-50"
                          onClick={() => handleSubmitAssignment(assignment.id)}
                        >
                          Submit
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Assignments List - Mobile */}
          <div className="sm:hidden mt-4 space-y-3">
            {filteredAssignments.map((assignment) => (
              <div
                key={assignment.id}
                className="border rounded-lg p-4 hover:shadow-md transition-shadow bg-white"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 truncate">{assignment.title}</h3>
                    <p className="text-sm text-gray-500">{assignment.subject}</p>
                  </div>
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded-full ml-2 ${
                      statusColors[assignment.status]
                    }`}
                  >
                    {assignment.status}
                  </span>
                </div>
                <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                  {assignment.description}
                </p>
                <div className="mt-3 flex justify-between items-center">
                  <span className="text-sm text-gray-500">
                    Due: {new Date(assignment.dueDate).toLocaleDateString()}
                  </span>
                  <div className="flex space-x-2">
                    <button 
                      className="text-blue-600 text-sm font-medium px-2 py-1 rounded hover:bg-blue-50"
                      onClick={() => setSelectedAssignment(assignment)}
                    >
                      View
                    </button>
                    {assignment.status !== "Submitted" && (
                      <button 
                        className="text-green-600 text-sm font-medium px-2 py-1 rounded hover:bg-green-50"
                        onClick={() => handleSubmitAssignment(assignment.id)}
                      >
                        Submit
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredAssignments.length === 0 && (
            <div className="text-center py-6 sm:py-10 px-4">
              <svg
                className="mx-auto h-10 sm:h-12 w-10 sm:w-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <h3 className="mt-2 text-base sm:text-lg font-medium text-gray-900">
                No assignments found
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-gray-500">
                {searchTerm || selectedSubject !== "All Subjects" || selectedStatus !== "All Status" 
                  ? "Try adjusting your search or filters"
                  : "You don't have any assignments yet. Check back later!"}
              </p>
              {(searchTerm || selectedSubject !== "All Subjects" || selectedStatus !== "All Status") && (
                <button
                  onClick={clearAllFilters}
                  className="mt-3 text-sm text-blue-600 hover:text-blue-800 px-3 py-1 rounded hover:bg-blue-50"
                >
                  Clear all filters
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* View Assignment Modal */}
      {selectedAssignment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-2 sm:p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto mx-2">
            <div className="p-6">
              <div className="flex justify-between items-start">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                  {selectedAssignment.title}
                </h2>
                <button 
                  onClick={() => setSelectedAssignment(null)}
                  className="text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100"
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="mt-4 space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Subject</h3>
                  <p className="mt-1 text-sm text-gray-900">{selectedAssignment.subject}</p>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Due Date</h3>
                  <p className="mt-1 text-sm text-gray-900">
                    {new Date(selectedAssignment.dueDate).toLocaleDateString()}
                  </p>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Status</h3>
                  <p className="mt-1">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      statusColors[selectedAssignment.status]
                    }`}>
                      {selectedAssignment.status}
                    </span>
                  </p>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Description</h3>
                  <p className="mt-1 text-sm text-gray-900 whitespace-pre-line">
                    {selectedAssignment.description}
                  </p>
                </div>
                
                {selectedAssignment.status !== "Submitted" && (
                  <div className="pt-4">
                    <button
                      onClick={() => {
                        setSelectedAssignment(null);
                        handleSubmitAssignment(selectedAssignment.id);
                      }}
                      className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded transition-colors"
                    >
                      Submit Assignment
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Submit Assignment Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-2 sm:p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-2">
            <div className="p-6">
              <div className="flex justify-between items-start">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                  Submit Assignment: {selectedAssignment?.title}
                </h2>
                <button 
                  onClick={() => setShowSubmitModal(false)}
                  className="text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100"
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="mt-4 space-y-4">
                <div>
                  <label htmlFor="submissionText" className="block text-sm font-medium text-gray-700">
                    Submission Notes
                  </label>
                  <textarea
                    id="submissionText"
                    rows={4}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    value={submissionText}
                    onChange={(e) => setSubmissionText(e.target.value)}
                    placeholder="Add any notes about your submission..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Upload Files
                  </label>
                  <div className="mt-1 flex justify-center px-4 sm:px-6 pt-3 sm:pt-5 pb-4 sm:pb-6 border-2 border-gray-300 border-dashed rounded-md">
                    <div className="space-y-1 text-center">
                      <svg
                        className="mx-auto h-10 sm:h-12 w-10 sm:w-12 text-gray-400"
                        stroke="currentColor"
                        fill="none"
                        viewBox="0 0 48 48"
                        aria-hidden="true"
                      >
                        <path
                          d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <div className="flex flex-col sm:flex-row text-sm text-gray-600 items-center justify-center">
                        <label
                          htmlFor="file-upload"
                          className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none"
                        >
                          <span>Upload a file</span>
                          <input id="file-upload" name="file-upload" type="file" className="sr-only" multiple />
                        </label>
                        <p className="sm:pl-1 text-xs sm:text-sm">or drag and drop</p>
                      </div>
                      <p className="text-xs text-gray-500">
                        PDF, DOC, PPT up to 10MB
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    onClick={() => setShowSubmitModal(false)}
                    className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmSubmission}
                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                  >
                    Submit Assignment
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Assignments;