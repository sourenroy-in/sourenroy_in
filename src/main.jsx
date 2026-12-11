/*
 * What: Starts the app: loads fonts and global CSS, then mounts the root React component.
 * Why it exists: Keeps startup separate from app behaviour so business logic stays in App.jsx.
 */

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "@fontsource/montserrat/latin-400.css";
import "@fontsource/montserrat/latin-500.css";
import "@fontsource/montserrat/latin-600.css";
import "@fontsource/montserrat/latin-700.css";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
