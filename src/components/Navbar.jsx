import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../ThemeContext";

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("user"));
    setUser(data);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <nav className="flex items-center bg-violet-600 p-4 text-white font-bold">
      
      {!user ? (
        <Link to="/login">Sign In</Link>
      ) : (
        <span>Hi, {user.name}</span>
      )}

      <div className="flex-1"></div>

      <h1 className="flex-1 text-center">My Store</h1>

      <div className="flex gap-4">
        <button onClick={toggleTheme}>
          {theme === "light" ? "🌙" : "☀️"}
        </button>

        <Link to="/">Home</Link>

        {user && <Link to="/add-product">Add Product</Link>}
        {user && <Link to="/cart">Cart</Link>}

        {user && (
          <button onClick={handleLogout} className="bg-red-500 px-2 rounded">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;