import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, RouterProvider } from "react-router-dom";
import Approuters from "./Router/Approuters.jsx";
import Provider from "./Provider/Provider.jsx";
// import ErrorBoundary from "./Errors/ErrorBoundary.jsx";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider>
      <RouterProvider router={Approuters} />
    </Provider>
  </StrictMode>
);
