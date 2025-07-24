"use client";

import { MoonIcon, SunIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";

export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const theme = localStorage.getItem("theme");
    setIsDark(theme === "dark");

    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const theme = !isDark;
    setIsDark(theme);

    localStorage.setItem("theme", theme ? "dark" : "light");

    if (theme) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <div onClick={toggleTheme} className="cursor-pointer">
      {isDark ? (
        <MoonIcon
          size={20}
          weight="bold"
          className="opacity-50 hover:opacity-100 transition-opacity duration-200"
        />
      ) : (
        <SunIcon
          size={20}
          weight="bold"
          className="opacity-50 hover:opacity-100 transition-opacity duration-200"
        />
      )}
    </div>
  );
};
