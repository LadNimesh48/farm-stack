import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import TaskContextProvider from "./context/TaskContext";
import { ToastContainer } from "react-toastify";
import './index.css'

ReactDOM.createRoot(document.getElementById("root")).render(
  <TaskContextProvider>
    <ToastContainer />
    <App />
  </TaskContextProvider>
);
