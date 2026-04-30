import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { authService } from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const initialToken = localStorage.getItem("studypal_token") || sessionStorage.getItem("studypal_session_token");
  const [token, setToken] = useState(initialToken);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(token));

  useEffect(() => {
    const bootstrap = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const { data } = await authService.profile();
        setUser(data.data);
      } catch (error) {
        localStorage.removeItem("studypal_token");
        sessionStorage.removeItem("studypal_session_token");
        setToken(null);
      } finally {
        setLoading(false);
      }
    };

    bootstrap();
  }, [token]);

  const login = async (payload, remember = true) => {
    const { data } = await authService.login(payload);
    if (remember) {
      localStorage.setItem("studypal_token", data.data.token);
      sessionStorage.removeItem("studypal_session_token");
    } else {
      sessionStorage.setItem("studypal_session_token", data.data.token);
      localStorage.removeItem("studypal_token");
    }
    setToken(data.data.token);
    setUser(data.data.user);
    toast.success("Welcome back.");
  };

  const register = async (payload) => {
    const { data } = await authService.register(payload);
    localStorage.setItem("studypal_token", data.data.token);
    setToken(data.data.token);
    setUser(data.data.user);
    toast.success("Your StudyPal account is ready.");
  };

  const logout = () => {
    localStorage.removeItem("studypal_token");
    sessionStorage.removeItem("studypal_session_token");
    setToken(null);
    setUser(null);
    toast.success("Signed out.");
  };

  const refreshProfile = async () => {
    const { data } = await authService.profile();
    setUser(data.data);
  };

  return (
    <AuthContext.Provider value={{ token, user, loading, login, register, logout, refreshProfile, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
