type ApiResponse<T = undefined> = {
  error: Boolean;
  message: string;
  data?: T;
};

type EmployeeAccess = {
  password?: string;
  email?: string;
};

type Departament = {
  departamentId: Int;
  departamentDescription: string;
};

type EmployeeDataRegister = {
  employeeName: string;
  employeeFisrtLastName: string;
  employeeSecondLastName: string;
  phone: string;
  employeeBirthday: Date;
  employeeGender: Gender;

  // informacion complementaria
  employeeRfc?: string;
  employeeCurp?: string;
  departamentId?: int;
  jobPositionId?: int;
  paymentId?: string;
  salary?: number;
  direction?: UserDirectionRegister;
};

type EmployeeRegister = EmployeeDataRegister & EmployeeAccess;

type EmployeeTableRow = {
  employeeId: string;
  employeeName: string;
  employeeFisrtLastName: string;
  employeeSecondLastName: string;
  departament: string;
  jobPosition: string;
  isEmployeeActive: boolean;
};
