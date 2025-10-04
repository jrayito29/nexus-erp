import { create } from "zustand";
import {
  getAllEmployees,
  createNewEmployee,
} from "../Controllers/employees_controller";

type EmployeesStore = {
  employees: EmployeeTableRow[];
  createNewEmployee: (user: EmployeeRegister) => Promise<ApiResponse>;
  getAllEmployees: () => Promise<EmployeeTableRow[]>;
  countEmployees: () => number;
  countActiveEmployees: () => number;
};

export const useEmployeesStore = create<EmployeesStore>((set, get) => ({
  employees: [],
  createNewEmployee: async (user: EmployeeRegister) => {
    const data = await createNewEmployee(user);
    if (data.error) throw new Error(data.message);
    return data;
  },
  getAllEmployees: async () => {
    const data = await getAllEmployees();

    if (data.error) throw new Error(data.message);
    set({ employees: data.data ?? [] });
    return data.data ?? [];
  },
  countEmployees: () => {
    const { employees } = get();
    return employees.length;
  },
  countActiveEmployees: () => {
    const { employees } = get();
    const activeEmployees = employees.map((e) => e.isEmployeeActive);
    return activeEmployees.length;
  },
}));
