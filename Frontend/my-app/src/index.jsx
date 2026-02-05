import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Main from "./main";
import Footer from "./Footer";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Main />
    <Footer />
  </StrictMode>
);
