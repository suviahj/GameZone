import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Noticias } from "./pages/Noticias";
import { Resenas } from "./pages/Resenas";
import { TopGames } from "./pages/TopGames";
import { Lanzamientos } from "./pages/Lanzamientos";
import { Guias } from "./pages/Guias";
import { Categorias } from "./pages/Categorias";
import { Curso } from "./pages/Curso";
import { Blog } from "./pages/Blog";
import { CV } from "./pages/CV";
import { FAQ } from "./pages/FAQ";
import { QuienesSomos } from "./pages/QuienesSomos";
import { Contacto } from "./pages/Contacto";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "noticias", Component: Noticias },
      { path: "resenas", Component: Resenas },
      { path: "top-games", Component: TopGames },
      { path: "lanzamientos", Component: Lanzamientos },
      { path: "guias", Component: Guias },
      { path: "categorias", Component: Categorias },
      { path: "curso", Component: Curso },
      { path: "blog", Component: Blog },
      { path: "cv", Component: CV },
      { path: "faq", Component: FAQ },
      { path: "quienes-somos", Component: QuienesSomos },
      { path: "contacto", Component: Contacto },
      { path: "*", Component: NotFound },
    ],
  },
]);
