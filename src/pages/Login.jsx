import { useState } from "react";
import api from "../api/axios";
import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../components/AuthCard";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [rememberMe,setrememberMe]=useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setMsg("");
    setLoading(true);

    try {
      const res = await api.post("/auth/login", form);
      setMsg(res.data.message || "Login successful");
      if(rememberMe){
        localStorage.setItem('token',res.data.token);
      }else{
        sessionStorage.setItem('token',res.data.token);
      }
      // go to profile/dashboard
      setTimeout(() => {
        navigate("/profile");
      }, 500);
    } catch (error) {
      setErr(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
      <AuthCard title="Login">
        {/* error */}
        {err && (
          <p className="text-red-300 text-sm text-center mb-3">
            {err}
          </p>
        )}

        {/* success */}
        {msg && (
          <p className="text-green-300 text-sm text-center mb-3">
            {msg}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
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

          <div className="flex justify-between text-sm text-white/80">
            <label className="flex items-center gap-2">
              <input type="checkbox"  checked={rememberMe} onChange={(e)=>setrememberMe(e.target.checked)}/>
              Remember me
            </label>

            <Link to="/forgot" className="hover:underline">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-white text-indigo-700 font-semibold hover:bg-gray-100 transition disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center text-white/80 mt-4">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="font-semibold underline">
            Register
          </Link>
        </p>
      </AuthCard>
    </div>
  );
}

export default Login;
