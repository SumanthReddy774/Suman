import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MdAnnouncement, MdOutlineCalendarToday, MdPerson } from 'react-icons/md';
import { FiClock } from 'react-icons/fi';

const Announcement = () => {
  const [announcements, setAnnouncements] = useState([
    {
      id: 1,
      title: "Semester Break Announcement",
      content: "The university will be closed for semester break from December 20th to January 5th. Classes will resume on January 6th.",
      date: "2023-12-15",
      time: "10:00 AM",
      author: "Registrar Office",
      important: true
    },
    {
      id: 2,
      title: "Library Maintenance",
      content: "The central library will be undergoing maintenance this weekend (November 25-26). Limited services will be available.",
      date: "2023-11-20",
      time: "2:30 PM",
      author: "Library Department",
      important: false
    },
    {
      id: 3,
      title: "Sports Day Event",
      content: "Annual sports day will be held on December 10th. All students are encouraged to participate. Registration deadline is December 1st.",
      date: "2023-11-18",
      time: "9:15 AM",
      author: "Sports Committee",
      important: true
    },
  ]);

  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAnnouncements = announcements.filter(announcement => {
    const matchesFilter = filter === 'all' || (filter === 'important' && announcement.important);
    const matchesSearch = announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         announcement.content.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 flex items-center">
              <MdAnnouncement className="mr-2 text-blue-600" />
              Announcements
            </h1>
            <p className="text-gray-600 mt-2">Stay updated with the latest university news and notices</p>
          </div>
          
          {/* Add announcement button (for admin) */}

        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
            <div className="flex space-x-2">
              <button 
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg ${filter === 'all' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
              >
                All
              </button>
              <button 
                onClick={() => setFilter('important')}
                className={`px-4 py-2 rounded-lg ${filter === 'important' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
              >
                Important
              </button>
            </div>
            
            <div className="relative w-full md:w-64">
              <input
                type="text"
                placeholder="Search announcements..."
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Announcements List */}
        <div className="space-y-6">
          {filteredAnnouncements.length > 0 ? (
            filteredAnnouncements.map(announcement => (
              <div 
                key={announcement.id} 
                className={`bg-white rounded-lg shadow overflow-hidden ${announcement.important ? 'border-l-4 border-red-500' : ''}`}
              >
                <div className="p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="text-xl font-semibold text-gray-800">{announcement.title}</h2>
                      {announcement.important && (
                        <span className="inline-block bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full mt-1">
                          Important
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-gray-500 flex items-center">
                      <MdOutlineCalendarToday className="mr-1" />
                      {formatDate(announcement.date)}
                    </div>
                  </div>
                  
                  <p className="mt-3 text-gray-600">{announcement.content}</p>
                  
                  <div className="mt-4 flex flex-wrap items-center text-sm text-gray-500 space-x-4">
                    <div className="flex items-center">
                      <FiClock className="mr-1" />
                      {announcement.time}
                    </div>
                    <div className="flex items-center">
                      <MdPerson className="mr-1" />
                      {announcement.author}
                    </div>
                  </div>
                </div>
              </div>
            ))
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
              <h3 className="mt-2 text-lg font-medium text-gray-900">No announcements found</h3>
              <p className="mt-1 text-gray-500">
                {searchTerm ? 'Try a different search term' : 'There are currently no announcements to display'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Announcement;