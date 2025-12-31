import CanvasEditor from "../components/CanvasEditor";

export default function Editor() {
  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <h1 className="text-2xl font-semibold mb-4">#Invitation poster</h1>

      <div className="flex gap-4 mb-4">
        <button className="tool-btn">Generate elements</button>
        <button className="tool-btn">Remove background</button>
        <button className="tool-btn">Crop & rotate</button>
        <button className="tool-btn">Share ↑</button>
      </div>

      <CanvasEditor />
    </div>
  );
}
