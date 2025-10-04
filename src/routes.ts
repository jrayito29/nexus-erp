import { createBrowserRouter, Outlet } from "react-router";
import { Login } from "./Pages/Login";
import { Dashboard } from "./Pages/Dashboard/Dashboard";
import { Products } from "./Pages/Products/Products";
import { NewProduct } from "./Pages/Products/NewProduct";
import { Pages } from "./Utils/enums";
import { ProtecteRoute } from "./protecte_route";
import { Employees } from "./Pages/Employees/Employees";
import { CreateEmployee } from "./Pages/Employees/CreateEmployee";

const router = createBrowserRouter([
  {
    path: Pages.Login,
    Component: Login,
  },
  {
    path: Pages.ProtecteRoute,
    Component: ProtecteRoute,
    children: [
      { index: true, Component: Dashboard },
      { path: Pages.Products, Component: Products },
      { path: Pages.AddProduct, Component: NewProduct },
      {
        path: Pages.Employees,
        Component: Outlet,
        children: [
          { index: true, Component: Employees },
          { path: Pages.CreateEmployee, Component: CreateEmployee },
        ],
      },
    ],
  },
]);

export default router;
