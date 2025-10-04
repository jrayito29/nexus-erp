import { HelperText, Label, Select } from "flowbite-react";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

type SelectJobPositionProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T, any, T>;
  required?: boolean;
};

export const SelectJobPosition = <T extends FieldValues>({
  ...props
}: SelectJobPositionProps<T>) => {
  const { name, control, required: isRequired } = props;
  return (
    <Controller
      name={name}
      control={control}
      rules={{
        validate: (value) => {
          if (value === 0) return "Seleccione un puesto válido";
          return true;
        },
      }}
      render={({ field, fieldState }) => {
        const { error } = fieldState;
        return (
          <div>
            <div className="mb-1 block">
              <Label className="text-gray-900 dark:text-white">
                Puesto:
                {isRequired && <span className="text-red-700"> *</span>}
              </Label>
            </div>
            <Select
              {...field}
              color={error?.type === "validate" ? "failure" : "gray"}
            >
              <option disabled value={0}>
                -- Seleccionar puesto--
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
