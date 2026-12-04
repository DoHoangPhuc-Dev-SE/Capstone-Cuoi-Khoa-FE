
import { useState } from "react";

export default function useAuth() {
  const [user, setUser] = useState(null);

  const isAuthenticated = Boolean(user);

  const login = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  return {
    user,
    isAuthenticated,
    login,
    logout,
  };
}
