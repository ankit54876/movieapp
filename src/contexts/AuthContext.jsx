import { createContext, useContext, useState, useCallback, useEffect } from "react";

const AuthContext = createContext(null);

const TOKEN_KEY = "moviedb_token";
const USER_KEY = "moviedb_user";
const LOGIN_API = "https://apis.ccbp.in/login";

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => !!localStorage.getItem(TOKEN_KEY));
  const [username, setUsername] = useState(() => localStorage.getItem(USER_KEY));

  useEffect(() => {
    const handler = () => {
      const hasToken = !!localStorage.getItem(TOKEN_KEY);
      setIsAuthenticated(hasToken);
      setUsername(localStorage.getItem(USER_KEY));
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  const login = useCallback(async (user, pass) => {
    try {
      const response = await fetch(LOGIN_API, {
        method: "POST",
        body: JSON.stringify({ username: user, password: pass }),
      });
      const data = await response.json();
      if (response.ok) {
        localStorage.setItem(TOKEN_KEY, data.jwt_token);
        localStorage.setItem(USER_KEY, user);
        setIsAuthenticated(true);
        setUsername(user);
        return { success: true };
      }
      return { success: false, error: data.error_msg || "Invalid credentials" };
    } catch {
      return { success: false, error: "Network error. Please try again." };
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setIsAuthenticated(false);
    setUsername(null);
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, username, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
