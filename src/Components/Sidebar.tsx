import { HomeIcon } from "../Icons/HomeIcon";
import { ProductIcon } from "../Icons/ProductIcon";
import { Pages } from "../Utils/enums";
import {
  SidebarItemGroup,
  SidebarItems,
  Sidebar as FlowSidebar,
  DarkThemeToggle,
} from "flowbite-react";
import { UserIcon } from "../Icons/UserIcon";
import { SidebarItemLink } from "./SidebarItemLink";

export const Sidebar = () => {
  return (
    <aside
      className="fixed top-0 left-0 z-40 w-64 h-screen transition-transform -translate-x-full border-r border-gray-200 sm:translate-x-0"
      aria-label="Sidebar"
    >
      <FlowSidebar aria-label="Sidebar">
        <SidebarItems>
          <SidebarItemGroup>
            <SidebarItemLink to={Pages.ProtecteRoute} icon={HomeIcon}>
              Dasboard{" "}
            </SidebarItemLink>
            <SidebarItemLink to={Pages.Products} icon={ProductIcon}>
              Productos{" "}
            </SidebarItemLink>
            <SidebarItemLink to={Pages.Employees} icon={UserIcon}>
              Usuarios{" "}
            </SidebarItemLink>
          </SidebarItemGroup>
        </SidebarItems>
        <DarkThemeToggle />
      </FlowSidebar>
    </aside>
  );
};
