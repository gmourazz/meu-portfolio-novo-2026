import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "@/app/App";
import "@/styles/index.css";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// No build, cada página já vem com o HTML pronto (pré-renderizado): o React só "acorda" esse HTML.
// No `npm run dev` a página vem vazia e o React desenha tudo.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
