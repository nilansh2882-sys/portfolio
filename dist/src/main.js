import { jsx as _jsx } from "react/jsx-runtime";
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";
const rootElement = document.getElementById("root");
if (!rootElement) {
    throw new Error("Portfolio app root element was not found.");
}
createRoot(rootElement).render(_jsx(React.StrictMode, { children: _jsx(App, {}) }));
