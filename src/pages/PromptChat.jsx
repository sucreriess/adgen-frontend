import { useNavigate } from "react-router-dom";
import ChatBubble from "../components/ChatBubble";
import AspectRatioSelector from "../components/AspectRatioSelector";

export default function PromptChat() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-center text-3xl mb-6">Imagine with AI power</h1>

      <div className="bg-gray-200 rounded-3xl p-8 max-w-5xl mx-auto space-y-6">
        <ChatBubble side="right" text="Create an invitation for a meeting" />

        <ChatBubble
          side="left"
          text="Choose the size you want your poster in or type a custom size"
        />

        <AspectRatioSelector />

        <button
          onClick={() => navigate("/editor")}
          className="block mx-auto mt-6 rounded-full border px-6 py-3"
        >
          Generate Poster →
        </button>
      </div>
    </div>
  );
}
