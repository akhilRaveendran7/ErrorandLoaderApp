import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./components/Home";
import Users from "./components/Users";
import Error from "./components/Error";
import { usersLoader } from "./loaders/usersLoader";

const Router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/users",
        element: <Users />,
        loader: usersLoader, // ✅ ONE LOADER
        errorElement: <Error />,
      },
    ],
  },
]);

export default Router;
