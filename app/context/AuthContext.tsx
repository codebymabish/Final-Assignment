"use client";

import React, { createContext, useContext, ReactNode, useEffect, useState } from "react";

interface AuthContextType {
  isAuthenticated: boolean;
  userRole: "student" | "teacher" | null;
  userId: string | null;
  userName: string | null;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  userRole: null,
  userId: null,
  userName: null,
  logout: () => {},
  loading: true,
});

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<"student" | "teacher" | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // This ensures code only runs on client side
  useEffect(() => {
    const checkAuth = () => {
      if (typeof window === "undefined") return;

      const token = localStorage.getItem("token");
      const user = localStorage.getItem("user");
      if (token && user) {
        try {
          const parsedUser = JSON.parse(user);
          setIsAuthenticated(true);
          setUserRole(parsedUser.role || null);
          setUserId(parsedUser.id || null);
          setUserName(parsedUser.fullName || null);
        } catch {
          // If user parsing fails, clear auth
          setIsAuthenticated(false);
          setUserRole(null);
          setUserId(null);
          setUserName(null);
        }
      } else {
        setIsAuthenticated(false);
        setUserRole(null);
        setUserId(null);
        setUserName(null);
      }
      setLoading(false);
    };

    checkAuth();

    // Sync auth across tabs
    const handleStorageChange = () => checkAuth();
    window.addEventListener("storage", handleStorageChange);

    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const logout = () => {
    if (typeof window === "undefined") return;

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsAuthenticated(false);
    setUserRole(null);
    setUserId(null);
    setUserName(null);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, userRole, userId, userName, logout, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Hook for consuming context
export const useAuth = () => useContext(AuthContext);

// Utility to get token outside React
export const getToken = () => (typeof window !== "undefined" ? localStorage.getItem("token") : null);
