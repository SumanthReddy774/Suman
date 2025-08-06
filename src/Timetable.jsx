const Timetable = () => {
  const timetableData = {
    Monday: ["Maths", "Physics", "Break", "DBMS", "English"],
    Tuesday: ["Chemistry", "Maths", "Break", "DBMS Lab", "Sports"],
    Wednesday: ["English", "Operating Systems", "Break", "AI", "Physics"],
    Thursday: ["Maths", "DBMS", "Break", "AI Lab", "Library"],
    Friday: ["Operating Systems", "DBMS", "Break", "Seminar", "Sports"],
  };

  const periods = ["9:00-10:00", "10:00-11:00", "11:00-11:15", "11:15-12:15", "12:15-1:15"];

  return (
    <div className="p-4 bg-gradient-to-br from-gray-50 to-blue-50 rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
        🗓️ Weekly Timetable
      </h2>
      
      <div className="overflow-x-auto rounded-xl shadow-md">
        <table className="min-w-full table-auto border-collapse">
          <thead className="bg-gradient-to-r from-blue-500 to-purple-500">
            <tr>
              <th className="px-6 py-3 text-left text-white font-bold rounded-tl-xl">Day</th>
              {periods.map((time, idx) => (
                <th 
                  key={idx} 
                  className={`px-4 py-3 text-white font-bold ${
                    idx === periods.length - 1 ? 'rounded-tr-xl' : ''
                  }`}
                >
                  {time}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Object.entries(timetableData).map(([day, subjects], idx) => (
              <tr 
                key={idx} 
                className={idx % 2 === 0 ? "bg-blue-50" : "bg-purple-50"}
              >
                <td className="px-6 py-3 font-medium text-blue-900">{day}</td>
                {subjects.map((subject, i) => (
                  <td 
                    key={i} 
                    className={`px-4 py-3 text-center ${
                      subject === "Break" 
                        ? "bg-gray-200 text-gray-700" 
                        : idx % 2 === 0 
                          ? "bg-blue-100 text-blue-800" 
                          : "bg-purple-100 text-purple-800"
                    } font-medium rounded mx-1 my-1`}
                  >
                    {subject}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex justify-center gap-4">
        <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
          Regular Classes
        </span>
        <span className="px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
          Alternate Classes
        </span>
        <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-200 text-gray-700">
          Break Time
        </span>
      </div>
    </div>
  );
};

export default Timetable;