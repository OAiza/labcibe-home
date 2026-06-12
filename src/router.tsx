import { createBrowserRouter } from "react-router-dom";
import Landing from "@/pages/Landing";
import NotFound from "@/pages/NotFound";
import UnderConstruction from "@/pages/UnderConstruction";
import Reportes from "@/pages/Reportes"; 
export const router = createBrowserRouter([
  {
    path: "/",
    element: <Landing />,
  },
  {
    path: "/reportar-estafa",
    element: <UnderConstruction />,
  },
  {
    path: "/reportes", // <-- Nueva ruta solicitada en el examen
    element: <Reportes />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);