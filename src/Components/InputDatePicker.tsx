import { Datepicker, HelperText, Label } from "flowbite-react";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

type InputDatePickerProps<T extends FieldValues> = {
  label: string;
  name: Path<T>;
  control: Control<T, any, T>;
  required?: Boolean;
  minDate?: Date,
  maxDate?: Date
};

export const InputDatePicker = <T extends FieldValues>({
  ...props
}: InputDatePickerProps<T>) => {
  const { label, name, control, required: isRequired = true, minDate, maxDate } = props;
  return (
    <Controller
      name={name}
      control={control}
      rules={{
        required: isRequired
          ? `El campo ${label.toLocaleLowerCase()} es requerido.`
          : false,
      }}
      render={({ field, fieldState }) => {
        const { error } = fieldState;
        return (
          <div>
            <div className="mb-1 block">
              <Label className="text-gray-900 dark:text-white">
                {label}:{isRequired && <span className="text-red-700"> *</span>}
              </Label>
            </div>
            <Datepicker
              {...field}
              minDate={minDate} maxDate={maxDate}
              language="es-Mx"
              labelTodayButton= "Hoy"
              labelClearButton="Limpiar"
              color={error?.type === "required" ? "failure" : "gray"}
            />
            {error?.type === "required" && (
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
