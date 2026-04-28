import React, { useState } from "react";
import { motion } from "framer-motion";
import { EarthCanvas } from "../canvas";
import { slideIn } from "../../utils/motion";
import { useNavigate, Link } from "react-router-dom";
import "regenerator-runtime/runtime";
import Swal from "sweetalert2";

const SignUp = () => {
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await fetch("http://localhost:8000/api/auth/signup/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      // ❌ validation errors
      if (
        data.name === "This field is required." ||
        data.age === "This field is required." ||
        data.email === "This field is required." ||
        data.password === "This field is required."
      ) {
        setLoading(false);
        Swal.fire({
          icon: "error",
          title: "Error...",
          text: "All fields are required!",
        });
        return;
      }

      // ❌ user exists
      if (data.success !== true) {
        setLoading(false);
        Swal.fire({
          icon: "error",
          title: "Error...",
          text: "User Already Exists.",
        });
        return;
      }

      // ✅ SUCCESS → LOGIN USER
      localStorage.setItem("user", JSON.stringify(data));

      Swal.fire({
        icon: "success",
        title: "Registered & Logged In",
        timer: 1500,
        showConfirmButton: false,
      });

      setLoading(false);

      // 🔥 IMPORTANT
      window.location.href = "/quiz";

    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };

  return (
    <div className="xl:mt-0 flex xl:flex-row flex-col-reverse gap-10 min-h-screen">
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.75] p-8"
      >
        <h3 className="text-4xl text-center text-white mb-10">
          User Registration
        </h3>

        <form className="flex flex-col gap-6">

          <input
            type="text"
            id="name"
            placeholder="Name"
            className="p-3 rounded"
            onChange={handleChange}
          />

          <input
            type="text"
            id="age"
            placeholder="Age"
            className="p-3 rounded"
            onChange={handleChange}
          />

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
            {loading ? "Registering..." : "Register"}
          </button>

          <div className="flex gap-4 justify-center text-white">
            <p>Already have an account?</p>
            <Link to="/login" className="text-blue-400">
              Login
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

export default SignUp;