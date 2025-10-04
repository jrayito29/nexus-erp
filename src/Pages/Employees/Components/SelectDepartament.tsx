import { useQuery } from "@tanstack/react-query";
import { HelperText, Label, Select } from "flowbite-react";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { toast } from "sonner";

const getAllDepartaments = async (): Promise<ApiResponse<Departament[]>> => {
  console.log("Consultando todos los departamentos");
  const response = await fetch("/api/users/get_all_departaments.php");
  if (!response.ok)
    throw new Error("Ocurrio un error al consultar todos los departamentos");

  return response.json();
};

type SelectDepartamentProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T, any, T>;
  required?: boolean;
};

export const SelectDepartament = <T extends FieldValues>({
  ...props
}: SelectDepartamentProps<T>) => {
  const { data, error } = useQuery({
    queryKey: ["all-departaments"],
    queryFn: async () => {
      const data = await getAllDepartaments();
      if (data.error) {
        toast.error(data.message);
        throw new Error(data.message);
      }
      console.log(data);
      return data.data ?? [];
    },
    staleTime: 1000 * 60 * 5,
  });

  const { name, control, required: isRequired } = props;
  return (
    <Controller
      name={name}
      control={control}
      rules={{
        validate: (value) => {
          if (value === 0) return "Seleccione un departamento válido";
          return true;
        },
      }}
      render={({ field, fieldState }) => {
        const { error } = fieldState;
        return (
          <div>
            <div className="mb-1 block">
              <Label className="text-gray-900 dark:text-white">
                Departamento:
                {isRequired && <span className="text-red-700"> *</span>}
              </Label>
            </div>
            <Select
              {...field}
              color={error?.type === "validate" ? "failure" : "gray"}
            >
              <option disabled value={0}>
                -- Seleccionar departamento--
              </option>
            </Select>
            {error?.type === "validate" && (
              <HelperText>
                <span className="font-medium text-red-600">
                  {error.message}
                </span>
              </HelperText>
            )}
          </div>
        );
      }}
    />
  );
};
