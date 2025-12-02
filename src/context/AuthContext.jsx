import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const isAuthenticated = !!user;

  // Load stored session on refresh
  useEffect(() => {
    const storedUser = localStorage.getItem("medscan_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Save login to localStorage
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("medscan_user", JSON.stringify(userData));
  };

  // Logout user
  const logout = () => {
    setUser(null);
    localStorage.removeItem("medscan_user");
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
