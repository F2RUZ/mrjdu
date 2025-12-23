import React, { useState } from "react";

const Settings = () => {
  const [username, setUsername] = useState("Feruz");
  const [color, setColor] = useState("#3b82f6");
  const [bio, setBio] = useState("Frontend developer 🚀");

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-6">⚙️ Settings Panel</h1>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Form */}
        <div className="space-y-4">
          <div>
            <label className="block mb-1">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-2 rounded bg-gray-800"
            />
          </div>

          <div>
            <label className="block mb-1">Favorite Color</label>
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="w-16 h-10 p-1 border-2 border-white rounded"
            />
          </div>

          <div>
            <label className="block mb-1">Bio</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full p-2 rounded bg-gray-800"
              rows="4"
            />
          </div>
        </div>

        {/* Live Preview */}
        <div className="bg-gray-800 p-6 rounded shadow">
          <h2 className="text-xl font-bold mb-4">🧑 Preview</h2>
          <div className="p-4 rounded" style={{ border: `2px solid ${color}` }}>
            <h3 className="text-2xl font-semibold mb-2" style={{ color }}>
              {username}
            </h3>
            <p className="text-gray-300">{bio}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
