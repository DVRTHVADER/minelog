import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "virtual:uno.css";
import App from "./App.tsx";
import ShiftLog from "./component/ShiftLog.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
    <ShiftLog />
  </StrictMode>,
);
