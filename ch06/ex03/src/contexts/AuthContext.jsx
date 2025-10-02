import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { parseFakeJWT, isExpired } from "../utils/jwt.js";

const AuthContext = createContext();
const KEY = "ex03_token";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(KEY));
  const [user, setUser] = useState(() => {
    const t = localStorage.getItem(KEY);
    if (!t || isExpired(t)) {
      localStorage.removeItem(KEY);
      return null;
    }
    return parseFakeJWT(t); // payload 안의 name, role 등
  });

  useEffect(() => {
    if (!token) {
      setUser(null);
      localStorage.removeItem(KEY);
      return;
    }
    if (isExpired(token)) {
      setToken(null);
      setUser(null);
      localStorage.removeItem(KEY);
      return;
    }
    setUser(parseFakeJWT(token));
  }, [token]);

  const login = ({ token }) => {
    localStorage.setItem(KEY, token);
    setToken(token);
    setUser(parseFakeJWT(token)); // JWT에 들어있는 payload를 user로 사용
  };

  const logout = () => {
    localStorage.removeItem(KEY);
    setToken(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({ token, user, isAuth: !!token && !!user, login, logout }),
    [token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
