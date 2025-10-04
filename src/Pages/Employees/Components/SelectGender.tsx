import { HelperText, Label, Select } from "flowbite-react";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

type SelectGenderProps<T extends FieldValues> = {
  // extender del type pasado
  name: Path<T>;
  control: Control<T, any, T>;
  required?: Boolean;
};

export const SelectGender = <T extends FieldValues>({
  ...props
}: SelectGenderProps<T>) => {
  // modifica tambien el componente
  const { name, control, required: isRequired = true } = props;

  return (
    <Controller
      name={name}
      control={control}
      rules={{
        validate: (value) => {
          if (isRequired && value === "N") {
            return "Seleccione un valor válido";
          }
          return true;
        },
      }}
      render={({ field, fieldState }) => {
        const { error } = fieldState;
        return (
          <div>
            <div className="mb-1 block">
              <Label className="text-gray-900 dark:text-white">
                Sexo:{isRequired && <span className="text-red-700"> *</span>}
              </Label>
            </div>
            <Select
              {...field}
              color={error?.type === "validate" ? "failure" : "gray"}
            >
              <option disabled value="N">
                -- Seleccionar sexo--
              </option>
              <option value="F">Femenino</option>
              <option value="M">Masculino</option>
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
