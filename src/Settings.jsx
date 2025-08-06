import React, { useState } from "react";
import { 
  FiMoon, 
  FiSun, 
  FiBell, 
  FiBellOff, 
  FiLock, 
  FiSave,
  FiWifi,
  FiGlobe
} from "react-icons/fi";

const Settings = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [autoSync, setAutoSync] = useState(false);
  const [language, setLanguage] = useState("English");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState({ text: "", type: "" });

  const handleSave = () => {
    if (password.trim() !== "" && confirmPassword.trim() !== "") {
      if (password === confirmPassword) {
        setMessage({ text: "Password updated successfully!", type: "success" });
        setPassword("");
        setConfirmPassword("");
      } else {
        setMessage({ text: "Passwords don't match!", type: "error" });
      }
    } else {
      setMessage({ text: "Please fill in both password fields", type: "warning" });
    }

    setTimeout(() => setMessage({ text: "", type: "" }), 5000);
  };

  const getMessageColor = () => {
    switch (message.type) {
      case "success": return "text-green-600";
      case "error": return "text-red-600";
      case "warning": return "text-yellow-600";
      default: return "";
    }
  };

  return (
    <div className={`p-6 rounded-xl shadow-lg max-w-3xl mx-auto ${darkMode ? "bg-gray-800 text-gray-100" : "bg-white text-gray-800"}`}>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <FiSun className={darkMode ? "text-yellow-300" : "text-blue-600"} />
          Settings
        </h2>
        <span className={`px-3 py-1 rounded-full text-sm ${darkMode ? "bg-gray-700" : "bg-blue-100 text-blue-800"}`}>
          {darkMode ? "Dark" : "Light"} Mode
        </span>
      </div>

      <div className="space-y-6">
        {/* Appearance Section */}
        <div className={`p-4 rounded-lg ${darkMode ? "bg-gray-700" : "bg-gray-50"}`}>
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <FiSun /> Appearance
          </h3>
          
          <div className="space-y-4">
            {/* Dark Mode Toggle */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {darkMode ? <FiMoon className="text-purple-400" /> : <FiSun className="text-yellow-500" />}
                <span>Dark Mode</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={darkMode}
                  onChange={() => setDarkMode(!darkMode)}
                />
                <div className={`w-11 h-6 rounded-full ${darkMode ? "bg-purple-600" : "bg-gray-300"}`}>
                  <div
                    className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${
                      darkMode ? "translate-x-5" : "translate-x-1"
                    }`}
                  />
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Notifications Section */}
        <div className={`p-4 rounded-lg ${darkMode ? "bg-gray-700" : "bg-gray-50"}`}>
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <FiBell /> Notifications
          </h3>
          
          <div className="space-y-4">
            {/* Notifications Toggle */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {notifications ? <FiBell className="text-blue-500" /> : <FiBellOff className="text-gray-500" />}
                <span>Enable Notifications</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={notifications}
                  onChange={() => setNotifications(!notifications)}
                />
                <div className={`w-11 h-6 rounded-full ${notifications ? "bg-blue-600" : "bg-gray-300"}`}>
                  <div
                    className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${
                      notifications ? "translate-x-5" : "translate-x-1"
                    }`}
                  />
                </div>
              </label>
            </div>

            {/* Auto Sync Toggle */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FiWifi className={autoSync ? "text-green-500" : "text-gray-500"} />
                <span>Auto Sync Data</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={autoSync}
                  onChange={() => setAutoSync(!autoSync)}
                />
                <div className={`w-11 h-6 rounded-full ${autoSync ? "bg-green-600" : "bg-gray-300"}`}>
                  <div
                    className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${
                      autoSync ? "translate-x-5" : "translate-x-1"
                    }`}
                  />
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Security Section */}
        <div className={`p-4 rounded-lg ${darkMode ? "bg-gray-700" : "bg-gray-50"}`}>
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <FiLock /> Security
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block mb-2 flex items-center gap-2">
                <FiLock className="text-blue-500" />
                New Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
                className={`w-full px-4 py-2 rounded border focus:outline-none focus:ring-2 ${
                  darkMode 
                    ? "bg-gray-600 border-gray-500 focus:ring-purple-500" 
                    : "border-gray-300 focus:ring-blue-500"
                }`}
              />
            </div>

            <div>
              <label className="block mb-2 flex items-center gap-2">
                <FiLock className="text-blue-500" />
                Confirm Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className={`w-full px-4 py-2 rounded border focus:outline-none focus:ring-2 ${
                  darkMode 
                    ? "bg-gray-600 border-gray-500 focus:ring-purple-500" 
                    : "border-gray-300 focus:ring-blue-500"
                }`}
              />
            </div>
          </div>
        </div>

        {/* Language Section */}
        <div className={`p-4 rounded-lg ${darkMode ? "bg-gray-700" : "bg-gray-50"}`}>
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <FiGlobe /> Language
          </h3>
          
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className={`w-full px-4 py-2 rounded border focus:outline-none focus:ring-2 ${
              darkMode 
                ? "bg-gray-600 border-gray-500 focus:ring-purple-500" 
                : "border-gray-300 focus:ring-blue-500"
            }`}
          >
            <option>English</option>
            <option>Spanish</option>
            <option>French</option>
            <option>German</option>
            <option>Chinese</option>
          </select>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className={`w-full py-3 px-6 rounded-lg font-medium flex items-center justify-center gap-2 ${
            darkMode 
              ? "bg-purple-600 hover:bg-purple-700 text-white" 
              : "bg-blue-600 hover:bg-blue-700 text-white"
          } transition-colors shadow-md`}
        >
          <FiSave /> Save All Changes
        </button>

        {/* Message */}
        {message.text && (
          <div className={`mt-4 p-3 rounded-lg text-center font-medium ${
            darkMode 
              ? message.type === "success" ? "bg-green-900 text-green-200" : 
                message.type === "error" ? "bg-red-900 text-red-200" : 
                "bg-yellow-900 text-yellow-200"
              : message.type === "success" ? "bg-green-100 text-green-800" : 
                message.type === "error" ? "bg-red-100 text-red-800" : 
                "bg-yellow-100 text-yellow-800"
          }`}>
            {message.text}
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;