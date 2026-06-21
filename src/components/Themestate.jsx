import React, { createContext, useState, useEffect, useContext } from "react";
const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    // وضعیت اولیه را از localStorage می‌خوانیم یا پیش‌فرض false می‌گذاریم
    const [darkMode, setDarkMode] = useState(() => {
      const savedTheme = localStorage.getItem("theme");
      return savedTheme === "dark";
    });
  
    useEffect(() => {
      // هر بار که darkMode تغییر کرد، کلاس را به body اضافه یا حذف کن
      // و در localStorage ذخیره کن
      if (darkMode) {
        document.body.classList.add("dark-mod");
        localStorage.setItem("theme", "dark");
      } else {
        document.body.classList.remove("dark-mod");
        localStorage.setItem("theme", "light");
      }
    }, [darkMode]);
  
    const toggleDarkMode = () => {
      setDarkMode((prev) => !prev);
    };
  
    return (
      <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
        {children}
      </ThemeContext.Provider>
    );
  };
  
  export const useTheme = () => {
    return useContext(ThemeContext);
  };