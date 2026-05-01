import { useCallback, useMemo, useState } from "react";
import { AuthContext } from "./AuthContextObject";
import { api } from "../services/api";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("lms_user");
    return saved ? JSON.parse(saved) : null;
  }, []);

  const saveSession = useCallback((nextUser) => {
    setUser(nextUser);
    localStorage.setItem("lms_user", JSON.stringify(nextUser));
  }, []);

  const login = useCallback(
    async (email, password) => {
      const found = await api.login(email.trim(), password);
      if (!found) throw new Error("Имэйл эсвэл нууц үг буруу байна.");
      saveSession(found);
      return found;
    },
    [saveSession],
  );

  const register = useCallback(
    async (payload) => {
      const created = await api.register(payload);
      saveSession(created);
      return created;
    },
    [saveSession],
  );

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("lms_user");
  }, []);

  const value = useMemo(
    () => ({ user, authLoading: false, login, register, logout }),
    [user, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
