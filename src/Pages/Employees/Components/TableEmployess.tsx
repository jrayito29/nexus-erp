import { useEmployeesStore } from "../../../store/employeesStore";
import { useQuery } from "@tanstack/react-query";
import { Badge } from "../../../Components/CustomBadge";
import { type TableColumn } from "react-data-table-component";
import { Table } from "../../../Components/Table";

export const TableEmployees = () => {
  const { employees, getAllEmployees } = useEmployeesStore((state) => state);

  const {} = useQuery({
    queryKey: ["get-all-employees"],
    queryFn: getAllEmployees,
    staleTime: 1000 * 60 * 5,
  });

  const columns: TableColumn<EmployeeTableRow>[] = [
    {
      name: "Nombre Completo",
      selector: (row) =>
        `${row.employeeName} ${row.employeeFisrtLastName} ${row.employeeSecondLastName}`,
    },
    {
      name: "Departamento",
      selector: (row) => row.departament,
    },
    {
      name: "Puesto",
      selector: (row) => row.jobPosition,
    },
    {
      name: "Status",
      selector: (row) => row.isEmployeeActive,
      cell: (row) => {
        if (row.isEmployeeActive)
          return <Badge label="Activo" type="success" />;
        return <Badge label="Inactivo" type="danger" />;
      },
    },
  ];

  return <Table columns={columns} data={employees} />;
};
