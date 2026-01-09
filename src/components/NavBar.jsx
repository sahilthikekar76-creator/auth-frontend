import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";

function NavBar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const checkAuth = async () => {
    try {
      const res = await api.get("/users/profile");
      setUser(res.data);
    } catch {
      setUser(null);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <h1
        className="text-xl font-bold text-indigo-600 cursor-pointer"
        onClick={() => navigate("/")}
      >
        AuthApp
      </h1>

      <div className="space-x-4">
        {!user ? (
          <>
            <NavLink to="/login" className="text-white bg-indigo-600 rounded-lg px-4 py-2">
              Login
            </NavLink>
            <NavLink
              to="/register"
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
            >
              Register
            </NavLink>
          </>
        ) : (
          <>
            <NavLink to="/profile" className="text-gray-600">
              Profile
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
}

export default NavBar;
