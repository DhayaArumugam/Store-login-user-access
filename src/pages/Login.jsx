import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Login = () => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // save user
    localStorage.setItem("user", JSON.stringify({ name: username }));

    // redirect
    navigate("/");
  };

  return (
    <div className="flex justify-center items-center h-[80vh]  ">
     
      <form onSubmit={handleLogin} className="p-6 shadow-lg rounded bg-gradient-to-r from-purple-300 via-pink-300 to-blue-300">
        <h1 className="text-xl font-bold mb-3">Welcome User!</h1>
        <span className="my-2 block">Login To My Store</span>

        <input
          type="text"
          placeholder="Username"
          className="border p-2 mb-3 w-full rounded"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 mb-3 w-full rounded"
        />

        <button className="bg-blue-500 text-white px-4 py-2 rounded w-full">
          Login
        </button>
        <h1 className="flex text-center mt-5"> <hr className="w-50 mt-3 mx-3" /> Login or <hr className="w-50 mt-3 mx-3" /> </h1>
        <div className="flex justify-evenly gap-4 mt-5">
          <button className="bg-white text-black px-5 w-full py-2 rounded bg-gradient-to-r from-green-400 to-blue-500">
           Google
          </button>
          <button className="bg-white text-black px-5 w-full py-2 rounded bg-gradient-to-r from-blue-400 to-purple-500 ">
           Favebook
          </button>
          </div>
          <span className="w-full text-center block mt-5">
            Don't have an account? <a href="/signup" className="text-blue-500 underline ">Signup</a>
          </span>

      </form>
    </div>

    
  );
};