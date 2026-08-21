import { Outlet } from "react-router";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function Layout() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Header />
      <main className="min-h-[calc(100vh-200px)]">
        <Outlet />
      </main>
      {/* Separador visual requerido por la consigna HTML */}
      <hr className="border-slate-700 mx-4" />
      <Footer />
    </div>
  );
}
