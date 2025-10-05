import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <nav className="bg-gray-800 dark:bg-gray-950 text-white p-4 flex justify-between items-center shadow-md">
      <h1 className="font-bold text-xl">Job Tracker</h1>
      <div className="flex items-center space-x-4">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive
              ? "text-blue-400 font-semibold transition-colors duration-300"
              : "text-white hover:text-blue-300 transition-colors duration-300"
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/add"
          className={({ isActive }) =>
            isActive
              ? "text-blue-400 font-semibold transition-colors duration-300"
              : "text-white hover:text-blue-300 transition-colors duration-300"
          }
        >
          Add Job
        </NavLink>
        <button
          onClick={toggleTheme}
          className="ml-4 px-3 py-1 rounded-full bg-gray-700 dark:bg-gray-200 text-white dark:text-gray-900 hover:bg-gray-600 dark:hover:bg-gray-300 transition-all duration-300 shadow-sm"
        >
          {theme === "dark" ? "☀" : "🌙"}
        </button>
      </div>
    </nav>
  );
}
