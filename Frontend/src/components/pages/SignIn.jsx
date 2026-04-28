import React, { useState } from "react";
import { motion } from "framer-motion";
import { EarthCanvas } from "../canvas";
import { slideIn } from "../../utils/motion";
import { useNavigate, Link } from "react-router-dom";
import "regenerator-runtime/runtime";
import Swal from "sweetalert2";

const SignIn = () => {
  const [formData, setFormData] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // 🔥 TEMP LOGIN (backend login broken)
    if (!formData.email || !formData.password) {
      Swal.fire({
        icon: "error",
        title: "Enter all fields",
      });
      return;
    }

    const fakeUser = {
      email: formData.email,
    };

    localStorage.setItem("user", JSON.stringify(fakeUser));

    Swal.fire({
      icon: "success",
      title: "Login Successful",
      timer: 1500,
      showConfirmButton: false,
    });

    window.location.href = "/quiz";
  };

  return (
    <div className="flex flex-col-reverse xl:flex-row gap-10 min-h-screen">
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.75] p-8"
      >
        <h3 className="text-4xl text-center text-white mb-10">Sign In</h3>

        <form className="flex flex-col gap-6">

          <input
            type="email"
            id="email"
            placeholder="Email"
            className="p-3 rounded"
            onChange={handleChange}
          />

          <input
            type="password"
            id="password"
            placeholder="Password"
            className="p-3 rounded"
            onChange={handleChange}
          />

          <button
            onClick={handleSubmit}
            className="bg-red-600 p-3 rounded text-black font-bold"
          >
            Sign In
          </button>

          <div className="flex gap-4 justify-center text-white">
            <p>Don't have an account?</p>
            <Link to="/register" className="text-blue-400">
              Register
            </Link>
          </div>
        </form>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="flex-1"
      >
        <EarthCanvas />
      </motion.div>
    </div>
  );
};

export default SignIn;