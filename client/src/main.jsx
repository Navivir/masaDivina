import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import 'flowbite';
import TagManager from "react-gtm-module";

const tagManagerArgs = {
  gtmId: "GTM-TNLC5KB5",
};

TagManager.initialize(tagManagerArgs);


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
