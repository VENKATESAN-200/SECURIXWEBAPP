import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, useLocation, useNavigate } from "react-router-dom";
import App from "./App";
import "./styles.css";

function RootWrapper() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to splash on initial load if not already on a specific page
    if (location.pathname === "/" && sessionStorage.getItem("visitedBefore") === null) {
      sessionStorage.setItem("visitedBefore", "true");
      navigate("/splash");
    }
  }, []);

  return <App />;
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <RootWrapper />
    </BrowserRouter>
  </React.StrictMode>
);
