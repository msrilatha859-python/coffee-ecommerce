import { Link, useNavigate } from "react-router-dom";
import react, { useState } from "react";
import axios from "axios";

function SignIn() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/login/",
        {
          username: username,
          password: password,
        }          
      );
      localStorage.setItem("token", response.data.access);
      localStorage.setItem("refreshToken", response.data.refresh);

      alert("Login Successful!");

      navigate("/");
    } catch (error) {
      console.log("Login error:", error.response?.data || error);
      alert(
        error.response?.data?.detail || "Invalid username or password"
      );
    }
  };
  return(
    <section className="min-h-screen flex items-center justify-center bg-[#fdf8f3]">
      <div className="bg-light shadow-amber-950 p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">
          Welcome back to Brewcart ☕
        </h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <input type="text"
           placeholder="Username"
           value={username}
           onChange={(e) => setUsername(e.target.value)}
           className="w-full px-4 py-3 border rounded-lg focus:outline-none" required />

          <input type="password"
           placeholder="Password" value={password}
           onChange={(e) => setPassword(e.target.value)}
           className="w-full px-4 py-3 border rounded-lg focus:outline-none" required />

          <button type="submit"
           className="w-full bg-[#6f4e37] text-white py-3 rounded-lg hover:bg-[#5a3d2b] transition">
            SignIn
          </button>
        </form>

        <p className="text-sm text-center mt-4">Don't have an account?{" "}</p>
        <Link to="/register" className="text-amber-700 font-semibold">Register</Link>
      </div>
    </section>
  );
}
export default SignIn;