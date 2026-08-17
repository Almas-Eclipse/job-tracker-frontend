import { createContext, useContext, useState, useEffect } from "react";
import authService from "../services/auth.service";


const AuthContext = createContext();


export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      authService
        .verify(token)
        .then((res) => {
          setUser(res.data.user);
          setIsLoading(false);
        })
        .catch(() => {
          localStorage.removeItem("token");
          setIsLoading(false);
        });
    } else {
      setIsLoading(false);
    }
  }, []);

 
  const login = (token, userData) => {
    localStorage.setItem("token", token);
    setUser(userData);
  };

 
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}


export function useAuth() {
  return useContext(AuthContext);
}