import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Cards from "./components/Cards";
import Footer from "./components/Footer";
import NavBAr from "./components/NavBAr";
import HomePage from "./pages/HomePage";
import Layout from "./components/Layout";
import AllCharacters from "./pages/AllCharacters";
import ErrorPage from "./pages/ErrorPage";
import CreateCharactere from "./components/CreateCharactere";
import DebugLocalStorage from "./components/DebugLocalStorage";
import LocalCharacteresPages from "./pages/LocalCharacteresPages";
import AllCharacteres from "./pages/AllCharacteres";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/tous-les-personnages", element: <AllCharacters /> },
      { path: "/tous-les-combattants", element: <AllCharacteres /> },
      { path: "/nouveaux-personnages", element: <CreateCharactere /> },
      { path: "/LEs Ajouts", element: <LocalCharacteresPages /> },

      { path: "/*", element: <ErrorPage /> },
    ],
  },
]);
function App() {
  return <RouterProvider router={router} />;
}

export default App;
