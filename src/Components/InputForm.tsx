import { HelperText, Label, TextInput } from "flowbite-react";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

type InputFormProps<T extends FieldValues> = {
  // extender del type pasado
  label: string;
  name: Path<T>;
  control: Control<T, any, T>;
  required?: Boolean;
  type?: React.HTMLInputTypeAttribute;
};

export const InputForm = <T extends FieldValues>({
  ...props
}: InputFormProps<T>) => {
  // modifica tambien el componente
  const {
    name,
    control,
    label,
    required: isRequited = true,
    type = "text",
  } = props;

  return (
    <Controller
      name={name}
      control={control}
      rules={{
        required: isRequited
          ? `El campo ${label.toLocaleLowerCase()} es obligatorio`
          : false,
      }}
      render={({ field, fieldState }) => {
        const { error } = fieldState;
        return (
          <div>
            <div className="mb-1 block">
              <Label className="text-gray-900 dark:text-white">
                {label}:{isRequited && <span className="text-red-700"> *</span>}
              </Label>
            </div>
            <TextInput
              {...field}
              type={type}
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
