"use client";

import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
  if (!email || !password) {
    toast.error("Enter all fields");
    return;
  }

  try {
    const res = await axios.post(
      "http://localhost:5000/api/auth/login",
      { email, password }
    );

    console.log("LOGIN RESPONSE:", res.data); // 🔥 DEBUG

    // ✅ SAVE TOKEN
    localStorage.setItem("token", res.data.token);

    // ✅ SAVE USER (THIS IS MISSING NOW)
    localStorage.setItem("user", JSON.stringify(res.data.user));

    toast.success("Login Successful 🚀");

    window.location.href = "/dashboard";

  } catch (err) {
    toast.error("Invalid Credentials");
  }
};

  return (
  <div className="flex flex-col md:flex-row min-h-screen bg-[#0B0B0B] text-white">

    {/* LEFT SIDE */}
    <div className="flex md:w-1/2 flex-col justify-center items-center md:items-start text-center md:text-left px-6 sm:px-10 md:px-16 lg:px-24 py-10 md:py-0">
      
      <h1 className="
        font-extrabold leading-tight tracking-tight
        text-2xl 
        sm:text-3xl 
        md:text-4xl 
        lg:text-3xl 
        xl:text-5xl
        whitespace-nowrap md:whitespace-nowrap
        overflow-hidden text-ellipsis
      ">
        Become.
        <span className="text-[#D4AF37]">Doctor.</span>
        Abroad.
      </h1>

      <p className="
        mt-2 text-gray-400 max-w-md
        text-sm 
        sm:text-xs 
        md:text-xm
      ">
        Guiding Aspiring Doctors Towards Global Medical Careers.
      </p>
    </div>

    {/* RIGHT SIDE */}
    <div className="flex w-full md:w-1/2 items-center justify-center px-4 sm:px-6 py-6 sm:py-10 md:py-0">
      
      <div className="
        bg-[#121212] 
        p-6 sm:p-8 md:p-10 lg:p-12
        rounded-2xl 
        w-full 
        max-w-sm 
        sm:max-w-md 
        md:max-w-lg 
        lg:max-w-xl
        shadow-2xl 
        border border-[#1f1f1f]
      ">
        
        <h2 className="
          font-bold text-center text-[#D4AF37]
          text-xl sm:text-2xl md:text-3xl
        ">
          Login
        </h2>

        <p className="
          text-center text-gray-300 mt-2 mb-6
          text-sm sm:text-base
        ">
          Welcome to Sunstone MBBS Abroad
        </p>

        {/* EMAIL */}
        <div className="mb-5">
          <label className="block text-xs sm:text-sm text-gray-300 mb-1">
            Email ID
          </label>
          <input
            type="email"
            placeholder="Enter Your Email ID"
            className="
              w-full 
              p-3 sm:p-3
              rounded-lg 
              bg-black 
              border border-gray-700 
              focus:border-[#D4AF37] 
              outline-none 
              text-sm sm:text-base
            "
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* PASSWORD */}
        <div className="mb-5">
          <label className="block text-xs sm:text-sm text-gray-300 mb-1">
            Password
          </label>
          <input
            type="password"
            placeholder="Enter Your Password"
            className="
              w-full 
              p-3 sm:p-3 
              rounded-lg 
              bg-black 
              border border-gray-700 
              focus:border-[#D4AF37] 
              outline-none 
              text-sm sm:text-base
            "
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <p className="text-sm text-[#D4AF37] mb-5 cursor-pointer">
          Forgot password?
        </p>

        {/* BUTTON */}
        <button
          onClick={handleLogin}
          className="
            w-full 
            bg-[#D4AF37] 
            text-black 
            py-3 sm:py-3
            rounded-lg 
            font-semibold 
            text-base sm:text-lg 
            hover:bg-[#C9A227] 
            transition 
            shadow-[0_0_20px_rgba(212,175,55,0.25)]
            cursor-pointer
          "
        >
          Log In
        </button>

        <p className="text-xs sm:text-sm text-gray-400 text-center mt-5">
          Secure access for counselors & admins
        </p>

      </div>
    </div>
  </div>
);
}