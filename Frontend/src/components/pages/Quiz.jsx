import React, { useState } from "react";
import { motion } from "framer-motion";
import { slideIn } from "../../utils/motion";
import { TypeAnimation } from "react-type-animation";
import { HiOutlineChevronDoubleDown } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import "regenerator-runtime/runtime";

const Quiz = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    question1: "", // Categorical: Educational Stream
    question2: "", // Numeric: Logical
    question3: "", // Numeric: Communication
    question4: "", // Numeric: Math
    question5: "", // Numeric: Creativity
    question6: "", // Categorical: Indoors/Outdoors
    question7: "", // Categorical: People/Machines
    question8: "", // Categorical: Introvert/Extrovert
    question9: "", // Numeric: Public Speaking
    question10: "", // Categorical: Complex Problems
    question11: "", // Categorical: Schedule
    question12: "", // Categorical: Risk
    question13: "", // Numeric: Stamina
    question14: "", // Categorical: Lead Team
    question15: "", // Numeric: Memory
    question16: "", // Categorical: Perspective
    question17: "", // Categorical: Motivation
    question18: "", // Categorical: Stress
    question19: "", // Categorical: Continuous Learning
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8000/api/get/quiz/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      console.log(formData);
      const data = await res.json();

      navigate("/predict", {
        state: {
          prediction: data.prediction,
          probability: data.probability,
        },
      });

      console.log(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex flex-col gap-10 overflow-hidden min-h-full sm:max-h-fit">
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.75] p-8 rounded-xl"
      >
        <div className="text-center">
          <TypeAnimation
            className="text-cyan-600 font-semibold text-6xl my-10"
            sequence={["Are you passionate to see your future ?"]}
            wrapper="span"
            cursor={false}
            style={{ display: "inline-block" }}
          />
          <div className="flex flex-row gap-8 text-center justify-center">
            <p className="text-red-500 text-3xl font-semibold">Try the Quiz</p>
            <button
              type="button"
              className="animate-bounce items-center focus:animate-none inline-flex text-md font-medium bg-red-600 mt-3 px-4 py-2 rounded-lg tracking-wide text-white cursor-text"
            >
              <HiOutlineChevronDoubleDown />
            </button>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-12 mx-48 flex flex-col gap-8 justify-items-center "
        >
          <div className="flex flex-col">
            <label>(1) What is your current Educational Stream / Background?</label>
            <select
              name="question1"
              value={formData.question1}
              onChange={handleChange}
              required
              className="bg-transparent py-4 px-6 ml-16 mt-5 placeholder:text-secondary text-red-400 rounded border font-medium bg-black"
            >
              <option value="">Select an option</option>
              <option value="Science">Science / Medical</option>
              <option value="Engineering">Engineering / Technology</option>
              <option value="Commerce">Commerce / Business</option>
              <option value="Arts">Arts / Humanities</option>
              <option value="General">General / High School</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label>(2) How would you rate your logical reasoning skills on a scale from 1 to 9?</label>
            <input
              type="number"
              name="question2"
              value={formData.question2}
              onChange={handleChange}
              min="1"
              max="9"
              required
              className="bg-transparent py-4 px-6 ml-16 mt-5 placeholder:text-secondary text-red-400 rounded border font-medium bg-black"
            />
          </div>

          <div className="flex flex-col">
            <label>(3) How would you rate your communication skills on a scale from 1 to 9?</label>
            <input
              type="number"
              name="question3"
              value={formData.question3}
              onChange={handleChange}
              min="1"
              max="9"
              required
              className="bg-transparent py-4 px-6 ml-16 mt-5 placeholder:text-secondary text-red-400 rounded border font-medium bg-black"
            />
          </div>

          <div className="flex flex-col">
            <label>(4) How would you rate your mathematical and quantitative skills on a scale from 1 to 9?</label>
            <input
              type="number"
              name="question4"
              value={formData.question4}
              onChange={handleChange}
              min="1"
              max="9"
              required
              className="bg-transparent py-4 px-6 ml-16 mt-5 placeholder:text-secondary text-red-400 rounded border font-medium bg-black"
            />
          </div>

          <div className="flex flex-col">
            <label>(5) How would you rate your creativity and design skills on a scale from 1 to 9?</label>
            <input
              type="number"
              name="question5"
              value={formData.question5}
              onChange={handleChange}
              min="1"
              max="9"
              required
              className="bg-transparent py-4 px-6 ml-16 mt-5 placeholder:text-secondary text-red-400 rounded border font-medium bg-black"
            />
          </div>

          <div className="flex flex-col">
            <label>(6) Do you prefer working indoors (office/desk) or outdoors (field/travel)?</label>
            <select
              name="question6"
              value={formData.question6}
              onChange={handleChange}
              required
              className="bg-transparent py-4 px-6 ml-16 mt-5 placeholder:text-secondary text-red-400 rounded border font-medium bg-black"
            >
              <option value="">Select an option</option>
              <option value="Indoors">Indoors</option>
              <option value="Outdoors">Outdoors</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label>(7) Do you prefer working with people (e.g., clients, patients, students) or with machines/data?</label>
            <select
              name="question7"
              value={formData.question7}
              onChange={handleChange}
              required
              className="bg-transparent py-4 px-6 ml-16 mt-5 placeholder:text-secondary text-red-400 rounded border font-medium bg-black"
            >
              <option value="">Select an option</option>
              <option value="People">People</option>
              <option value="Machines/Data">Machines/Data</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label>(8) Do you consider yourself more of an introvert or an extrovert?</label>
            <select
              name="question8"
              value={formData.question8}
              onChange={handleChange}
              required
              className="bg-transparent py-4 px-6 ml-16 mt-5 placeholder:text-secondary text-red-400 rounded border font-medium bg-black"
            >
              <option value="">Select an option</option>
              <option value="Introvert">Introvert</option>
              <option value="Extrovert">Extrovert</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label>(9) How comfortable are you with public speaking on a scale from 1 to 9?</label>
            <input
              type="number"
              name="question9"
              value={formData.question9}
              onChange={handleChange}
              min="1"
              max="9"
              required
              className="bg-transparent py-4 px-6 ml-16 mt-5 placeholder:text-secondary text-red-400 rounded border font-medium bg-black"
            />
          </div>

          <div className="flex flex-col">
            <label>(10) Do you enjoy solving complex, abstract problems?</label>
            <select
              name="question10"
              value={formData.question10}
              onChange={handleChange}
              required
              className="bg-transparent py-4 px-6 ml-16 mt-5 placeholder:text-secondary text-red-400 rounded border font-medium bg-black"
            >
              <option value="">Select an option</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label>(11) Do you prefer a structured routine or a flexible schedule?</label>
            <select
              name="question11"
              value={formData.question11}
              onChange={handleChange}
              required
              className="bg-transparent py-4 px-6 ml-16 mt-5 placeholder:text-secondary text-red-400 rounded border font-medium bg-black"
            >
              <option value="">Select an option</option>
              <option value="Structured">Structured Routine</option>
              <option value="Flexible">Flexible Schedule</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label>(12) Are you comfortable taking financial or career risks for higher potential rewards?</label>
            <select
              name="question12"
              value={formData.question12}
              onChange={handleChange}
              required
              className="bg-transparent py-4 px-6 ml-16 mt-5 placeholder:text-secondary text-red-400 rounded border font-medium bg-black"
            >
              <option value="">Select an option</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label>(13) How would you rate your physical stamina on a scale from 1 to 9?</label>
            <input
              type="number"
              name="question13"
              value={formData.question13}
              onChange={handleChange}
              min="1"
              max="9"
              required
              className="bg-transparent py-4 px-6 ml-16 mt-5 placeholder:text-secondary text-red-400 rounded border font-medium bg-black"
            />
          </div>

          <div className="flex flex-col">
            <label>(14) Do you enjoy taking the lead and managing a team?</label>
            <select
              name="question14"
              value={formData.question14}
              onChange={handleChange}
              required
              className="bg-transparent py-4 px-6 ml-16 mt-5 placeholder:text-secondary text-red-400 rounded border font-medium bg-black"
            >
              <option value="">Select an option</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label>(15) How would you rate your memory and ability to retain information on a scale from 1 to 9?</label>
            <input
              type="number"
              name="question15"
              value={formData.question15}
              onChange={handleChange}
              min="1"
              max="9"
              required
              className="bg-transparent py-4 px-6 ml-16 mt-5 placeholder:text-secondary text-red-400 rounded border font-medium bg-black"
            />
          </div>

          <div className="flex flex-col">
            <label>(16) Are you more detail-oriented or focused on the big-picture?</label>
            <select
              name="question16"
              value={formData.question16}
              onChange={handleChange}
              required
              className="bg-transparent py-4 px-6 ml-16 mt-5 placeholder:text-secondary text-red-400 rounded border font-medium bg-black"
            >
              <option value="">Select an option</option>
              <option value="Detail-oriented">Detail-oriented</option>
              <option value="Big-picture">Big-picture</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label>(17) What is your primary motivation in a career?</label>
            <select
              name="question17"
              value={formData.question17}
              onChange={handleChange}
              required
              className="bg-transparent py-4 px-6 ml-16 mt-5 placeholder:text-secondary text-red-400 rounded border font-medium bg-black"
            >
              <option value="">Select an option</option>
              <option value="Money">High Salary / Money</option>
              <option value="Helping Others">Helping Others / Social Impact</option>
              <option value="Creativity">Creative Expression</option>
              <option value="Stability">Job Stability / Security</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label>(18) Do you handle high-stress environments well?</label>
            <select
              name="question18"
              value={formData.question18}
              onChange={handleChange}
              required
              className="bg-transparent py-4 px-6 ml-16 mt-5 placeholder:text-secondary text-red-400 rounded border font-medium bg-black"
            >
              <option value="">Select an option</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label>(19) Are you interested in continuous learning and taking additional certifications throughout your career?</label>
            <select
              name="question19"
              value={formData.question19}
              onChange={handleChange}
              required
              className="bg-transparent py-4 px-6 ml-16 mt-5 placeholder:text-secondary text-red-400 rounded border font-medium bg-black"
            >
              <option value="">Select an option</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>

          <div className="flex flex-row justify-center items-center">
            <button
              type="submit"
              className=" py-3 px-8 rounded-xl bg-red-600 w-fit hover:bg-red-500 text-white font-semibold shadow-md shadow-primary"
            >
              Let's See Your Future
            </button>
          </div>
        </form>
      </motion.div>
      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="xl:flex-1 xl:h-auto md:h-[550px] h-[350px]"
      ></motion.div>
    </div>
  );
};

export default Quiz;
