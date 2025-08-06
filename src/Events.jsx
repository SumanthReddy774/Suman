import React, { useState } from 'react';
import { 
  FiCalendar, 
  FiPlus, 
  FiFilter,
  FiSearch,
  FiClock,
  FiMapPin
} from 'react-icons/fi';
import { format, parseISO, isToday, isTomorrow } from 'date-fns';

const Events = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    description: ''
  });

  // Sample events data
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Campus Tour',
      date: '2023-06-15',
      time: '10:00 AM',
      location: 'Main Campus',
      description: 'Guided tour of the university facilities'
    },
    {
      id: 2,
      title: 'Tech Workshop',
      date: '2023-06-18',
      time: '2:00 PM',
      location: 'Computer Lab B',
      description: 'Introduction to React programming'
    },
    {
      id: 3,
      title: 'Career Fair',
      date: '2023-06-20',
      time: '9:00 AM',
      location: 'Student Center',
      description: 'Meet potential employers'
    },
    {
      id: 4,
      title: 'Alumni Meetup',
      date: '2023-06-22',
      time: '6:00 PM',
      location: 'University Cafe',
      description: 'Networking with graduates'
    }
  ]);

  const handleAddEvent = (e) => {
    e.preventDefault();
    const event = {
      id: events.length + 1,
      ...newEvent
    };
    setEvents([...events, event]);
    setNewEvent({
      title: '',
      date: '',
      time: '',
      location: '',
      description: ''
    });
    setShowAddModal(false);
  };

  const filteredEvents = events.filter(event => {
    // Filter by tab
    const now = new Date();
    const eventDate = parseISO(event.date);
    
    if (activeTab === 'past' && eventDate < now) return true;
    if (activeTab === 'upcoming' && eventDate >= now) return true;
    if (activeTab === 'today' && isToday(eventDate)) return true;
    
    return false;
  }).filter(event => {
    // Filter by search query
    return event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
           event.location.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const getDateLabel = (dateString) => {
    const date = parseISO(dateString);
    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';
    return format(date, 'MMMM d, yyyy');
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div className="flex items-center mb-4 md:mb-0">
          <FiCalendar className="text-2xl text-blue-600 mr-3" />
          <h1 className="text-2xl font-bold text-gray-800">University Events</h1>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative flex-grow">
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search events..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-6">
        {['upcoming', 'today', 'past'].map((tab) => (
          <button
            key={tab}
            className={`px-4 py-2 font-medium capitalize ${activeTab === tab ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab} ({events.filter(e => {
              const now = new Date();
              const eventDate = parseISO(e.date);
              if (tab === 'past') return eventDate < now;
              if (tab === 'upcoming') return eventDate >= now;
              if (tab === 'today') return isToday(eventDate);
              return false;
            }).length})
          </button>
        ))}
      </div>

      {/* Events List */}
      {filteredEvents.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((event) => (
            <div key={event.id} className="border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-blue-50 p-4 border-b">
                <h3 className="font-bold text-lg text-gray-800">{event.title}</h3>
                <p className="text-blue-600 font-medium">{getDateLabel(event.date)}</p>
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2 mb-3 text-gray-600">
                  <FiClock />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-2 mb-3 text-gray-600">
                  <FiMapPin />
                  <span>{event.location}</span>
                </div>
                <p className="text-gray-700 mb-4">{event.description}</p>
                <button className="text-blue-600 hover:text-blue-800 font-medium">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No {activeTab} events found</p>
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="mt-2 text-blue-600 hover:underline"
            >
              Clear search
            </button>
          )}
        </div>
      )}

      {/* Add Event Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
            <div className="p-6">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <FiPlus /> Add New Event
              </h2>
              
              <form onSubmit={handleAddEvent}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Event Title</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={newEvent.title}
                      onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                      required
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                      <input
                        type="date"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={newEvent.date}
                        onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                      <input
                        type="time"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={newEvent.time}
                        onChange={(e) => setNewEvent({...newEvent, time: e.target.value})}
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={newEvent.location}
                      onChange={(e) => setNewEvent({...newEvent, location: e.target.value})}
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={newEvent.description}
                      onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                    />
                  </div>
                </div>
                
                <div className="mt-6 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Add Event
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;