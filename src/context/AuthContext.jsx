import { createContext, useCallback, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(() => localStorage.getItem("venus_token") || "");
  const [role, setRoleState] = useState(() => localStorage.getItem("venus_role") || "");
  const [userName, setUserNameState] = useState(() => localStorage.getItem("venus_name") || "");

  const setToken = useCallback((t) => {
    setTokenState(t);
    if (t) localStorage.setItem("venus_token", t);
    else localStorage.removeItem("venus_token");
  }, []);

  const setRole = useCallback((r) => {
    setRoleState(r);
    if (r) localStorage.setItem("venus_role", r);
    else localStorage.removeItem("venus_role");
  }, []);

  const setUserName = useCallback((n) => {
    setUserNameState(n);
    if (n) localStorage.setItem("venus_name", n);
    else localStorage.removeItem("venus_name");
  }, []);

  const logout = useCallback(() => {
    setToken("");
    setRole("");
    setUserName("");
  }, [setToken, setRole, setUserName]);

  const value = useMemo(
    () => ({ token, role, userName, setToken, setRole, setUserName, logout }),
    [token, role, userName, setToken, setRole, setUserName, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuthContext must be used within AuthProvider");
  return context;
}
