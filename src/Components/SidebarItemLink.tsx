import { SidebarItem } from "flowbite-react";
import type { FC, SVGProps } from "react";
import { useNavigate } from "react-router";

export const SidebarItemLink = ({
  to,
  icon: Icon,
  children,
}: {
  to: string;
  icon?: FC<SVGProps<SVGSVGElement>>;
  children: React.ReactNode;
}) => {
  const navigate = useNavigate();

  return (
    <SidebarItem
      icon={Icon}
      onClick={() => navigate(to, { viewTransition: true })}
      className="cursor-pointer font-rubik text-gray-700 hover:bg-gray-200 dark:hover:text-white"
    >
      {children}
    </SidebarItem>
  );
};
