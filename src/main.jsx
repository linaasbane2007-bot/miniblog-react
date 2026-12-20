import { createRoot } from "react-dom/client";
import { FavoritesProvider } from "./context/FavoritesContext";
import App from "./App";

createRoot(document.getElementById("root")).render(
  <FavoritesProvider>
    <App />
  </FavoritesProvider>
)