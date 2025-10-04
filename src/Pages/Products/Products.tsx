import { Outlet } from "react-router";
import { Navbar } from "../../Components/Navbar";
import { Sidebar } from "../../Components/Sidebar";

export const Products = () => {

  return <h1>Productos</h1>
    return (
    <>
      <Navbar />
      <Sidebar />
      <div className="p-4 sm:ml-64">
        <div className="p-4 mt-14">
          <Outlet />
        </div>
      </div>
    </>
  );
}