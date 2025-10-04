import { Link, useLocation, useNavigate } from "react-router";
import { PAGES_NAMES } from "../Utils/page_names";
import { BreadcrumbItem, Breadcrumb as BreadcrumbBite } from "flowbite-react";

export const Breadcrumb = () => {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);
  const navigate = useNavigate();

  return (
    <BreadcrumbBite aria-label="Default breadcrumb example">
      {pathnames.map((name, index) => {
        const isLast = index === pathnames.length - 1;
        const currentName = isLast ? name : "/" + name;
        const namePage = PAGES_NAMES[currentName] ?? "sin ruta definida";

        if (!isLast)
          return (
            <BreadcrumbItem
              key={name}
              className="cursor-pointer"
              onClick={() => navigate(currentName, { viewTransition: true })}
            >
              <span className="text-sm font-medium hover:text-blue-700 dark:text-gray-400 dark:hover:text-white">
                {namePage}
              </span>
            </BreadcrumbItem>
          );

        return <BreadcrumbItem key={name}>{namePage}</BreadcrumbItem>;
      })}
    </BreadcrumbBite>
  );
};
