import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { MainProvider } from "./context/MainContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <MainProvider>
    <App />
  </MainProvider>
);
