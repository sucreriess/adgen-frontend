import Sidebar from "../components/Sidebar";
import TrendCard from "../components/TrendCard";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-blue-700">
      <Sidebar />

      <main className="flex-1 bg-white rounded-l-3xl p-10">
        <h1 className="text-4xl font-bold text-center text-blue-700">AdGen</h1>
        <p className="text-center mt-4 text-lg">
          Build professional-quality creatives for your brand
        </p>

        <button
          onClick={() => navigate("/create")}
          className="mt-8 mx-auto block w-2/3 rounded-full border-2 border-blue-700 p-6 text-xl"
        >
          Write a prompt and start generating +
        </button>

        <h2 className="mt-12 text-2xl font-semibold">Latest trends</h2>

        <div className="grid grid-cols-4 gap-6 mt-6">
          <TrendCard title="Promote my bakery opening" />
          <TrendCard title="A city skyline at dusk" />
          <TrendCard title="Minimal skincare product" />
          <TrendCard title="Invitation poster" />
        </div>
      </main>
    </div>
  );
}
