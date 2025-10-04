import { Button } from "flowbite-react";
import { AddUserIcon } from "../../Icons/AddUserIcon";
import { Link } from "react-router";
import { Pages } from "../../Utils/enums";
import { ContainerCards, Card } from "../../Components/CustomCard";
import { TableEmployees } from "./Components/TableEmployess";
import { useEmployeesStore } from "../../store/employeesStore";

export const Employees = () => {
  const { countEmployees, countActiveEmployees } = useEmployeesStore(
    (state) => state
  );
  return (
    <>
      <div className="flex justify-end">
        <Button as={Link} to={Pages.CreateEmployee}>
          <AddUserIcon />
          <span className="ml-2 font-rubik">Agregar Usuario</span>
        </Button>
      </div>
      <ContainerCards>
        <Card label="Total Empleados" data={countEmployees()} />
        <Card label="Empleados Activos" data={countActiveEmployees()} />
      </ContainerCards>
      <TableEmployees />
    </>
  );
};
