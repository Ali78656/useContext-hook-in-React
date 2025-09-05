import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div
      style={{
        textAlign: "center",
        padding: "20px",
        backgroundColor: theme === "light" ? "#fff" : "#333",
        color: theme === "light" ? "#000" : "#fff",
        minHeight: "100vh",
      }}
    >
      <h2>Current Theme: {theme.toUpperCase()}</h2>
      <button
        onClick={toggleTheme}
        style={{
          padding: "10px 20px",
          marginTop: "10px",
          backgroundColor: theme === "light" ? "#000" : "#fff",
          color: theme === "light" ? "#fff" : "#000",
          border: "none",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Toggle Theme
      </button>
    </div>
  );
};

export default ThemeSwitcher;
