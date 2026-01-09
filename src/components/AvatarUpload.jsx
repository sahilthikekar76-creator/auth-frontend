import { useState, useEffect } from "react";
import api from "../api/axios";

function AvatarUpload({ currentAvatar, onUpload }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  


  // Load existing avatar (only once or when user changes)
  useEffect(() => {
    if (currentAvatar) {
      setPreview(`http://localhost:5000/${currentAvatar}`);
    }
  }, [currentAvatar]);

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (!f) return;

    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleUpload = async () => {
    if (!file) return alert("Select an image");

    const formData = new FormData();
    formData.append("avatar", file);

    setLoading(true);
    try {
      const res = await api.post("/users/avatar", formData);

      const avatarPath = res.data.user.avatar;

      // 🔥 IMPORTANT
      setPreview(`http://localhost:5000/${avatarPath}`);
      onUpload(avatarPath);
      setFile(null);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {preview && (
        <img
          src={preview}
          alt="Avatar"
          className="w-24 h-24 rounded-full object-cover border"
        />
      )}

      <input type="file" accept="image/*" onChange={handleFileChange} />

      <button
        onClick={handleUpload}
        disabled={loading}
        className="px-4 py-2 bg-indigo-600 text-white rounded disabled:opacity-50"
      >
        {loading ? "Uploading..." : "Upload Avatar"}
      </button>
    </div>
  );
}

export default AvatarUpload;
