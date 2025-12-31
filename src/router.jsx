import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home";
import PromptChat from "./pages/PromptChat";
import Editor from "./pages/Editor";

export const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/create", element: <PromptChat /> },
  { path: "/editor", element: <Editor /> },
]);
