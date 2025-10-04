const clearData = (data: Record<string, any>): Record<string, any> => {
  const newData: Record<string, any> = {};
  for (const key in data) {
    if (data[key] instanceof Date) {
      newData[key] = data[key];
      continue;
    }

    if (typeof data[key] === "object" && data[key] !== null) {
      newData[key] = clearData(data[key]);
      continue;
    }
    if (data[key] === "" || data[key] === undefined) continue;

    newData[key] = data[key];
  }
  return newData;
};

export const login = async (user: UserLogin): Promise<AuthResponse> => {
  const response = await fetch("/api/Users/login.php", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });

  if (!response.ok) {
    throw new Error("Ocurrio un error al iniciar sesión");
  }

  return response.json();
};

export const checkSesion = async (): Promise<AuthResponse> => {
  const response = await fetch("/api/users/check_sesion.php", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) {
    throw new Error("Error al comporbar la sesión");
  }

  return response.json();
};

export const createNewEmployee = async (
  user: EmployeeRegister
): Promise<ApiResponse> => {
  const clearDataUser = clearData(user);
  console.log(clearDataUser);

  const response = await fetch("/api/users/create_employee.php", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(clearDataUser),
  });

  return response.json();
};

export const getAllEmployees = async (): Promise<ApiResponse> => {
  const response = await fetch("/api/users/get_all_employees.php", {
    credentials: "include",
  });
  if (!response.ok) throw new Error("Error fetching employees");

  return response.json();
};
