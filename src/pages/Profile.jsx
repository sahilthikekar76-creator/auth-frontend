import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import AuthCard from "../components/AuthCard";
import AvatarUpload from "../components/AvatarUpload";

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const fetchProfile = async () => {
    try {
      const res = await api.get("/users/profile");
      setUser(res.data);
    } catch (error) {
      navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      console.error(error);
    } finally {
      navigate("/login");
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

   const handleAvatarUpdate = (newAvatar) => {
    setUser((prev) => ({ ...prev, avatar: newAvatar }));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
        <p className="text-white text-lg font-semibold">Loading profile...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
      <AuthCard title="My Profile">
        <div className="space-y-3 text-white">
          <p>
            <span className="font-semibold">Name:</span> {user.name}
          </p>
          <p>
            <span className="font-semibold">Email:</span> {user.email}
          </p>
          <AvatarUpload
        currentAvatar={user.avatar}
        onUpload={handleAvatarUpdate}
      />
          <button
            onClick={logout}
            className="mt-6 w-full py-3 rounded-xl border border-indigo-400  bg-red-500 text-white font-bold hover:bg-red-600 transition"
            >
          Logout
        </button>
        </div>
      </AuthCard>
    </div>
  );
}

export default Profile;
