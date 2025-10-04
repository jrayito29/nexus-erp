type Gender = "M" | "F" | "N";

type UserLogin = {
  company: string;
  email: string;
  password: string;
};

type AuthResponse = {
  auth: boolean;
  message: string;
};

type UserDirectionRegister = {
  country: string;
  state: string;
  municipality: string;
  locality: string;
  street: string;
  colony: string;
  stateCode: string;
  extNumber: string;
  intNumber: string;
};
