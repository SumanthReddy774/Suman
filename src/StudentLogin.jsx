import  { useState } from "react";
import { useNavigate } from "react-router-dom";

const StudentLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (
      username === "student@gmail.com" &&
      password === "Student@123" &&
      password.length >= 8
    ) {
      localStorage.setItem("studentUsername", "Student");
      navigate("/dashboard");
    } else {
      setError("Invalid credentials. Please check your email and password.");
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center relative flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://th-i.thgim.com/public/incoming/5ed2s9/article66892687.ece/alternates/LANDSCAPE_1200/1693_20_9_2021_16_42_33_5_ANNA_UNIVERSITY_04.JPG')",
      }}
    >
      <div className="absolute top-10 w-full text-center z-10">
        <h1 className="text-black text-4xl font-extrabold drop-shadow-lg">
          ANNA UNIVERSITY
        </h1>
      </div>

      <div className="relative z-10 bg-white bg-opacity-95 p-8 rounded shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Student Login
        </h2>

        <form className="space-y-4" onSubmit={handleLogin}>
          <input
            type="email"
            name="username"
            placeholder="Email"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="password"
            name="password"
            placeholder="Password (min 8 chars)"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {error && (
            <p className="text-red-600 text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-green-700 transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default StudentLogin;
