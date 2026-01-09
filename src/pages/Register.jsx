import { useState } from "react";
import api from "../api/axios";
import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../components/AuthCard";
import { FaGoogle, FaFacebook, FaGithub } from "react-icons/fa";
function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // frontend validation
    if (form.password !== form.confirmPassword) {
      setErr("Passwords do not match");
      return;
    }

    setErr("");
    setMsg("");
    setLoading(true);

    try {
      const { name, email, password } = form;

      const res = await api.post("/auth/register", {
        name,
        email,
        password,
      });

      setMsg(res.data.message || "Registered successfully");

      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (error) {
      setErr(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
      <AuthCard title="Register">
        {/* error message */}
        {err && (
          <p className="text-red-300 text-sm text-center mb-3">
            {err}
          </p>
        )}

        {/* success message */}
        {msg && (
          <p className="text-green-300 text-sm text-center mb-3">
            {msg}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full bg-white/20 text-white placeholder-white/70 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full bg-white/20 text-white placeholder-white/70 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full bg-white/20 text-white placeholder-white/70 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <input
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
            className="w-full bg-white/20 text-white placeholder-white/70 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <button
            disabled={loading}
            className="w-full py-3 rounded-xl bg-white text-indigo-700 font-semibold hover:bg-gray-100 transition disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="text-center text-white/80 mt-4">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold underline">
            Login
          </Link>
        </p>
       <p className="text-center text-white/80 mt-4"> Or You can sign in with</p>
       <div className="flex flex-row justify-centre items-centre gap-6 px-32 mt-4">
        <button className="w-36 h-6  rounded-full flex items-center justify-center text-white bg-white/20  hover:bg-pink-500 p-1">
          <FaGoogle size={20}/>
        </button>
        <button className="w-36 h-6 flex items-center justify-center text-white bg-white/20  rounded-full hover:bg-blue-700 p-1">
          <FaFacebook size={20}/>
        </button>
        <button className="w-36 h-6 flex items-center justify-center text-white bg-white/20  rounded-full hover:bg-black p-1">
          <FaGithub size={20}/>
        </button>
       </div>
      </AuthCard>
    </div>
  );
}

export default Register;
