import React, { useContext } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AddProduct from "./pages/AddProduct";
import Cart from "./pages/Cart";

import ProductReview from "./pages/ProductReview";
import { CartProvider } from "./CartContext";
import { ThemeContext } from "./ThemeContext";
import ProtectedRoute from "./components/ProtectedRoute";
import { Login } from "./pages/Login";

function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <CartProvider>
      <div
        className={`flex flex-col min-h-screen ${
          theme === "dark"
            ? "bg-black text-white"
            : "bg-white text-black"
        }`}
      >
        <Navbar />

        <main className="flex-grow">
       <Routes>
  <Route path="/" element={<Home />} />
  
  <Route path="/login" element={<Login />} />

  <Route
    path="/add-product"
    element={
      <ProtectedRoute>
        <AddProduct />
      </ProtectedRoute>
    }
  />

  <Route
    path="/cart"
    element={
      <ProtectedRoute>
        <Cart />
      </ProtectedRoute>
    }
  />

  <Route path="/review/:id" element={<ProductReview />} />
</Routes>
        </main>

        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;