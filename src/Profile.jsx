import React, { useEffect, useState } from "react";
import { FaUserCircle, FaEdit, FaSave } from "react-icons/fa";
import { MdEmail, MdSchool, MdAssignmentInd } from "react-icons/md";
import { IoPerson } from "react-icons/io5";

const Profile = () => {
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    course: "B.Tech Computer Science",
    enrollmentNo: "CSE2025001",
    photoUrl: ""
  });

  useEffect(() => {
    const storedName = localStorage.getItem("studentUsername") || "Student";
    const storedEmail = localStorage.getItem("studentEmail") || "student@example.com";
    const storedPhoto = localStorage.getItem("studentPhoto") || 
      "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=500&q=80";

    setFormData({
      username: storedName,
      email: storedEmail,
      course: "B.Tech Computer Science",
      enrollmentNo: "CSE2025001",
      photoUrl: storedPhoto
    });
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    localStorage.setItem("studentUsername", formData.username);
    localStorage.setItem("studentEmail", formData.email);
    localStorage.setItem("studentPhoto", formData.photoUrl);
    setEditMode(false);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photoUrl: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-400 p-6 text-white text-center">
          <h1 className="text-3xl font-bold">Student Profile</h1>
          <button 
            onClick={() => editMode ? handleSave() : setEditMode(true)}
            className="mt-4 px-4 py-2 bg-white text-blue-600 rounded-full flex items-center gap-2 mx-auto hover:bg-blue-50 transition-colors"
          >
            {editMode ? (
              <>
                <FaSave /> Save Changes
              </>
            ) : (
              <>
                <FaEdit /> Edit Profile
              </>
            )}
          </button>
        </div>

        {/* Profile Content */}
        <div className="p-6">
          {/* Profile Picture */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative group">
              <img
                src={formData.photoUrl}
                alt="Profile"
                className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
              />
              {editMode && (
                <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <label className="cursor-pointer text-white text-sm font-medium">
                    Change Photo
                    <input 
                      type="file" 
                      onChange={handleImageUpload}
                      accept="image/*"
                      className="hidden"
                    />
                  </label>
                </div>
              )}
            </div>
          </div>

          {/* Profile Details */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <IoPerson className="text-2xl text-blue-500 mt-1" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-500">Full Name</label>
                {editMode ? (
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    className="w-full p-2 border-b-2 border-blue-200 focus:border-blue-500 outline-none"
                  />
                ) : (
                  <p className="text-lg font-medium">{formData.username}</p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MdEmail className="text-2xl text-blue-500 mt-1" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-500">Email</label>
                {editMode ? (
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full p-2 border-b-2 border-blue-200 focus:border-blue-500 outline-none"
                  />
                ) : (
                  <p className="text-lg font-medium">{formData.email}</p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MdSchool className="text-2xl text-blue-500 mt-1" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-500">Course</label>
                {editMode ? (
                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleInputChange}
                    className="w-full p-2 border-b-2 border-blue-200 focus:border-blue-500 outline-none bg-white"
                  >
                    <option>B.Tech Computer Science</option>
                    <option>B.Tech Electrical Engineering</option>
                    <option>B.Tech Mechanical Engineering</option>
                    <option>B.Tech Civil Engineering</option>
                  </select>
                ) : (
                  <p className="text-lg font-medium">{formData.course}</p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MdAssignmentInd className="text-2xl text-blue-500 mt-1" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-500">Enrollment Number</label>
                <p className="text-lg font-medium">{formData.enrollmentNo}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;