import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

const resolveTheme = (theme) => {
  if (theme === "system") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  return theme;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(localStorage.getItem("studypal_theme") || "system");

  useEffect(() => {
    const activeTheme = resolveTheme(theme);
    document.documentElement.classList.toggle("dark", activeTheme === "dark");
    localStorage.setItem("studypal_theme", theme);
  }, [theme]);

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => useContext(ThemeContext);
