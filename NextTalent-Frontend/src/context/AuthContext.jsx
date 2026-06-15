import { createContext, useContext, useState, useCallback } from "react";

const AuthContext = createContext(null);

function decodeRole(token) {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    // role may come as "ROLE_CANDIDATE" / "ROLE_RECRUITER" or "CANDIDATE" / "RECRUITER"
    let role = payload.role || payload.roles || payload.authorities || "";
    if (Array.isArray(role)) role = role[0];
    role = String(role).replace("ROLE_", "");
    return role;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("nt_token"));
  const [role, setRole] = useState(() => localStorage.getItem("nt_role"));

  const login = useCallback((newToken) => {
    const r = decodeRole(newToken);
    localStorage.setItem("nt_token", newToken);
    if (r) localStorage.setItem("nt_role", r);
    setToken(newToken);
    setRole(r);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("nt_token");
    localStorage.removeItem("nt_role");
    setToken(null);
    setRole(null);
  }, []);

  const value = { token, role, isAuthenticated: !!token, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
