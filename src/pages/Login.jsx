import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import toast, { Toaster } from "react-hot-toast";

export default function Login() {
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({
    username: "hackrfone",
    password: "hackrftwo",
  });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(form);
    if (success) {
      toast.success("Successfully logged in!");
      setTimeout(() => navigate("/"), 1500);
    } else {
      toast.error("Invalid credentials or not authorized");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center text-white bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://wallpapers.com/images/hd/multicolored-heart-pulse-waveform-on-black-background-4wdscfe3gsff4psx.jpg')",
      }}
    >
      <Toaster position="top-center" reverseOrder={false} />
      <form
        onSubmit={handleSubmit}
        className="bg-gray-900 bg-opacity-80 p-8 rounded-xl w-full max-w-md shadow-lg"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">🩺 Admin Login</h2>
        <input
          value={form.username}
          type="text"
          placeholder="Username"
          className="w-full mb-3 p-2 rounded bg-gray-700 focus:outline-none"
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
        <input
          value={form.password}
          type="password"
          placeholder="Password"
          className="w-full mb-3 p-2 rounded bg-gray-700 focus:outline-none"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 w-full py-2 rounded mt-4"
        >
          Login
        </button>
      </form>
    </div>
  );
}
