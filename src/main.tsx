import { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import App from "./app/App";
import "./styles.css";
import "./dwarka-reference.css";

const AdminApp = lazy(() => import("./features/admin/AdminApp"));
const isAdminRoute = window.location.pathname.startsWith("/admin");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {isAdminRoute ? (
      <Suspense
        fallback={<div className="admin-loading">Opening administration…</div>}
      >
        <AdminApp />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
);
