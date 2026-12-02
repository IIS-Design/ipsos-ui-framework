import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { PageWidthProvider } from "./components/ui/page-width";
import "./styles/ui.css";
import "./catalog.css";
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <PageWidthProvider
      storageKey="ipsos-ui-catalog:full-width"
      standardWidth="1100px"
    >
      <App />
    </PageWidthProvider>
  </React.StrictMode>,
);
