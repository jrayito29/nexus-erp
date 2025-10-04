import DataTable, { type TableColumn } from "react-data-table-component";
import { useThemeMode } from "flowbite-react";

type TableProps<T> = {
  columns: TableColumn<T>[];
  data: T[];
};

export const Table = <T,>({ ...props }: TableProps<T>) => {
  const { mode } = useThemeMode();
  const paginationComponentOptions = {
    rowsPerPageText: "Filas por página",
    rangeSeparatorText: "de",
    selectAllRowsItem: true,
    selectAllRowsItemText: "Todos",
  };

  const customStyles = {
    cells: {
      style: {
        fontFamily: "Rubik",
        paddingLeft: "8px", // override the cell padding for data cells
        paddingRight: "8px",
      },
    },
  };

  const { columns, data } = props;

  return (
    <DataTable
      columns={columns}
      data={data}
      pagination
      paginationComponentOptions={paginationComponentOptions}
      theme={mode}
      customStyles={customStyles}
    />
  );
};
