import React, { useState } from "react";
import { askAi } from "./lib/ai.js";

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [isLoading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    e.preventDefault();
    setPrompt(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const response = await askAi(prompt);
    setResponse(response);
    setPrompt("");
    setLoading(false);
  };

  return (
    <div className="bg-[#FAFFCA] flex items-center justify-center min-h-screen p-6">
      <div className="bg-[#D9E9CF] shadow-xl rounded-3xl p-8 w-[28rem] text-center space-y-6 border border-[#B6CEB4]">
        <h1 className="text-3xl font-extrabold text-[#96A78D] tracking-wide drop-shadow-sm">
          Tofu AI
        </h1>

        <input
          value={prompt}
          onChange={handleInputChange}
          placeholder="Type your question here..."
          className="bg-[#F0F0F0] border-2 border-[#B6CEB4] rounded-xl px-5 py-3 w-full text-lg shadow-sm focus:outline-none focus:ring-4 focus:ring-[#96A78D]/50 transition"
        />

        <button
          onClick={handleSubmit}
          className="bg-[#96A78D] text-white font-semibold rounded-xl py-3 w-full text-lg shadow-md transition duration-300 ease-in-out hover:bg-[#7E8F74] hover:scale-105 active:scale-95 focus:ring-4 focus:ring-[#B6CEB4]"
        >
          {isLoading ? " Generating..." : " Ask Tofu"}
        </button>

        {response && (
          <div className="bg-[#B6CEB4] text-[#3C3C3C] rounded-xl p-5 shadow-md border border-[#96A78D]/40">
            <h2 className="font-bold text-lg mb-2 text-[#4F5C48]">Tofu Response:</h2>
            <p className="text-md leading-relaxed">{response}</p>
          </div>
        )}
      </div>
    </div>
  );
}
