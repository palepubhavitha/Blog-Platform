<div className="particles">
  {[...Array(25)].map((_, i) => (
    <span key={i}></span>
  ))}
</div>


import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);