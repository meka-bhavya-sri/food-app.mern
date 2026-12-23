
// Imports StrictMode to help identify potential problems
import { StrictMode } from "react";

// Imports createRoot to render the React application
import { createRoot } from "react-dom/client";

import "./index.css";
import App from "./App.jsx";

// Imports Redux Provider and store
import { Provider } from "react-redux";
import store from "./Store.js";

// Renders the React application inside the root element
createRoot(document.getElementById("root")).render(
  <StrictMode>

    {/* Makes Redux store available to all components */}
    <Provider store={store}>
      <App />
    </Provider>

  </StrictMode>,
);
