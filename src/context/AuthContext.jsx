import React, { createContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = ({ username, password }) => {
    // Hamma foydalanuvchilar uchun login variantlari (simple version)
    const users = [
      { username: "hackrfone", password: "hackrftwo", role: "Root" },
      { username: "admin", password: "admin123", role: "Admin" },
      { username: "super", password: "super123", role: "Superadmin" },
    ];

    const foundUser = users.find(
      (u) => u.username === username && u.password === password
    );

    if (foundUser) {
      setUser({ role: foundUser.role });
      return true;
    }

    return false;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
