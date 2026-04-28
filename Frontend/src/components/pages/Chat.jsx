import { useState } from "react";
import "../../index.css";
import axios from "axios";

const Message = ({ message }) => {
  const isBot = message.role === "bot";

  return (
    <div className={`flex ${isBot ? "justify-start" : "justify-end"} mb-6 px-4`}>
      <div
        className={`flex items-end max-w-[70%] ${
          isBot ? "" : "flex-row-reverse"
        }`}
      >
        {/* Avatar */}
        <img
          src={isBot ? "/bot.png" : "/user.jpg"}
          alt="avatar"
          className="w-10 h-10 rounded-full mx-2"
        />

        {/* Message Bubble */}
        <div
          className={`px-4 py-3 rounded-2xl shadow-md text-sm leading-relaxed ${
            isBot
              ? "bg-gray-200 text-black rounded-bl-none"
              : "bg-blue-500 text-white rounded-br-none"
          }`}
        >
          {message.content}
        </div>
      </div>
    </div>
  );
};

const Chat = () => {
  const [messages, setMessages] = useState([
    { role: "bot", content: "Hello, how can I assist you?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/chat/",
        {
          message: input,
        }
      );

      const botReply = response.data.response.output_text;

      const botMessage = {
        role: "bot",
        content: botReply,
      };

      setMessages((prev) => [...prev, botMessage]);

    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          content: "Error connecting to backend.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-900 text-white">
      
      {/* Heading */}
      <h1 className="text-4xl font-bold mt-10 mb-6">
        Chat with Personal Assistant
      </h1>

      {/* Chat Box */}
      <div className="w-full max-w-3xl bg-gray-800 rounded-xl shadow-lg flex flex-col h-[70vh]">
        
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4">
          {messages.map((msg, index) => (
            <Message key={index} message={msg} />
          ))}

          {loading && (
            <div className="text-left text-gray-300 px-4">Thinking...</div>
          )}
        </div>

        {/* Input Box */}
        <div className="p-4 border-t border-gray-700 flex">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 p-3 rounded-lg text-black outline-none"
            placeholder="Type your message..."
          />
          <button
            onClick={handleSend}
            className="ml-3 bg-blue-600 hover:bg-blue-800 px-6 py-2 rounded-lg"
          >
            Send
          </button>
        </div>

      </div>
    </div>
  );
};

export default Chat;