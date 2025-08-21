"use client";
import { useState, FormEvent } from "react";
import axios from "axios";

export default function Login() {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:4000/api/login", {
        username,
        password,
      });

      const result = response.data;
      alert(result.message);

      if (result.status === true) {
        localStorage.setItem("token", result.token);
        window.location.href = "/";
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("Login failed.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-purple-100 via-white to-purple-200 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white border border-purple-200 shadow-lg rounded-xl p-8"
      >
        <h2 className="text-2xl font-semibold text-purple-700 text-center mb-6">
          เข้าสู่ระบบ
        </h2>

        <div className="mb-4">
          <label htmlFor="username" className="block text-sm font-medium text-purple-700 mb-1">
            ชื่อผู้ใช้
          </label>
          <input
            id="username"
            type="text"
            placeholder="กรอกชื่อผู้ใช้ของคุณ"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-2 border border-purple-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-400"
            required
          />
        </div>

        <div className="mb-6">
          <label htmlFor="password" className="block text-sm font-medium text-purple-700 mb-1">
            รหัสผ่าน
          </label>
          <input
            id="password"
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border border-purple-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-400"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-purple-600 text-white py-2 rounded-md hover:bg-purple-700 transition duration-200 font-medium"
        >
          เข้าสู่ระบบ
        </button>
      </form>
    </div>
  );
}
