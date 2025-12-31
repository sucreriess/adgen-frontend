import { useNavigate } from "react-router-dom";

export default function TrendCard({
  type = "Design",
  title,
  image,
  prompt,
}) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/prompt", {
      state: {
        prompt,
        type,
      },
    });
  };

  return (
    <div
      onClick={handleClick}
      className="cursor-pointer bg-white border-2 border-black rounded-2xl p-4 w-[240px] hover:shadow-xl transition"
    >
      {/* Tag */}
      <span
        className={`text-sm font-semibold ${
          type === "Design" ? "text-purple-600" : "text-blue-600"
        }`}
      >
        {type}
      </span>

      {/* Title */}
      <p className="mt-2 text-sm font-medium text-gray-800">
        {title}
      </p>

      {/* Image Preview */}
      <div className="mt-3 h-[140px] rounded-xl overflow-hidden border">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
