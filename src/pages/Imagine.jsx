import { useState } from "react";

export default function Imagine() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const sendPrompt = async () => {
    if (!input.trim()) return;

    // user message
    setMessages(prev => [...prev, { role: "user", text: input }]);

    // mock AI response (replace with API later)
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        { role: "ai", text: `Generated idea for: "${input}"` }
      ]);
    }, 500);

    setInput("");
  };

  return (
    <div className="p-10 max-w-xl">
      <h1 className="text-2xl font-semibold mb-6">
        Imagine with AI power
      </h1>

      <div className="space-y-3 mb-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`p-3 rounded-xl ${
              msg.role === "user"
                ? "bg-gray-200 text-right"
                : "bg-black text-white"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Describe your poster..."
          className="flex-1 p-3 rounded-full border"
        />
        <button
          onClick={sendPrompt}
          className="px-6 py-2 rounded-full bg-black text-white"
        >
          Send
        </button>
      </div>
    </div>
  );
}
