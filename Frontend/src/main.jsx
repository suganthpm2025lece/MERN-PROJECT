
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./index.css";
import App from "./App.jsx";
import { NameContextProvider } from "./Hooks/NameContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <NameContextProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </NameContextProvider>
  </StrictMode>
);
