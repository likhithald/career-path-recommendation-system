import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HelpToSignUp from "./components/help/HelpToSignUp";
import HelpToHome from "./components/help/HelpToHome";
import HelpToQuiz from "./components/help/HelpToQuiz";
import HelpToSignIn from "./components/help/HelpToSignIn"; // ✅ ADD THIS
import NotFound from "./components/pages/NotFound";
import { Predict } from "./components";
import Chat from "./components/pages/Chat";
import VoiceBot from "./components/pages/Voice";
import "regenerator-runtime/runtime";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<HelpToHome />} />
        <Route path="/login" element={<HelpToSignIn />} />
        <Route path="/register" element={<HelpToSignUp />} />
        <Route path="/quiz" element={<HelpToQuiz />} />
        <Route path="/predict" element={<Predict />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/voice" element={<VoiceBot />} />
      </Routes>
    </BrowserRouter>
  );
}