
  import { createRoot } from "react-dom/client";
  import App from "./app/App.tsx";
  import "./styles/index.css";

  const rootEl = document.getElementById("root")!;
  // Keep the prerendered HTML so a failed route chunk can fall back to it.
  if (rootEl.firstElementChild) (window as any).__CP_PRERENDER__ = { path: window.location.pathname, html: rootEl.innerHTML };
  createRoot(rootEl).render(<App />);
  