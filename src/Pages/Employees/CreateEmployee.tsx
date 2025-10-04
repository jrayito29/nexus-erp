import { useForm } from "react-hook-form";
import { Breadcrumb } from "../../Components/Breadcrumb";
import { InputForm } from "../../Components/InputForm";
import { SaveIcon } from "../../Icons/SaveIcon";
import { InputDatePicker } from "../../Components/InputDatePicker";
import { InputNumber } from "../../Components/InputNumber";
import { SelectGender } from "./Components/SelectGender";
import { toast } from "sonner";
import { LoadingButton } from "../../Components/LoadingButton";
import { useMutation } from "@tanstack/react-query";
import { useEmployeesStore } from "../../store/employeesStore";
import { Pages } from "../../Utils/enums";
import { useNavigate } from "react-router";
import { SelectDepartament } from "./Components/SelectDepartament";
import { SelectJobPosition } from "./Components/SelectJobPosition";

export const CreateEmployee = () => {
  const navigate = useNavigate();
  //const [isSave, setIsSave] = useState(false);
  const { createNewEmployee } = useEmployeesStore((state) => state);
  const { control, handleSubmit } = useForm<EmployeeRegister>({
    defaultValues: {
      employeeName: "",
      employeeFisrtLastName: "",
      employeeSecondLastName: "",
      phone: "",
      employeeBirthday: new Date(),
      departamentId: 0,
      email: "",
      password: "",
      employeeCurp: "",
      employeeGender: "N",
      employeeRfc: "",
      paymentId: "",
      salary: 0,
      jobPositionId: 0,
      direction: {
        stateCode: "",
        colony: "",
        country: "",
        extNumber: "",
        intNumber: "",
        locality: "",
        municipality: "",
        state: "",
        street: "",
      },
    },
  });

  const { isPending, mutate } = useMutation({
    mutationKey: ["create-employee"],
    mutationFn: (user: EmployeeRegister) => createNewEmployee(user),
    onSuccess: () => {
      toast.success("Empleado guardado correctamente");
      navigate(Pages.Employees, { viewTransition: true });
    },
    onError: (error) => toast.error(error.message),
  });

  const onSubmit = (data: EmployeeRegister) => {
    mutate(data);
  };

  return (
    <>
      <Breadcrumb />
      <section className="pt-3">
        <p className="text-lg font-bold dark:text-white">Información General</p>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid xl:grid-cols-4 gap-4 md:grid-cols-2 mt-5">
            <InputForm
              label="Nombre(s)"
              control={control}
              name="employeeName"
            />
            <InputForm
              label="Apellido Paterno"
              control={control}
              name="employeeFisrtLastName"
            />
            <InputForm
              label="Apellido Materno"
              control={control}
              name="employeeSecondLastName"
            />
            <SelectGender control={control} name="employeeGender" />
            <InputNumber
              label="Número de contacto"
              control={control}
              name="phone"
              mask="___ ___ ____"
            />
            <InputDatePicker
              name="employeeBirthday"
              control={control}
              label="Fecha de nacimiento"
              maxDate={new Date()}
            />
            <SelectDepartament control={control} name="departamentId" />
            <SelectJobPosition control={control} name="jobPositionId" />
          </div>
          <p className="text-lg font-bold dark:text-white mt-10">
            Información Adicional
          </p>
          <div className="grid xl:grid-cols-4 gap-4 md:grid-cols-2 mt-5">
            <InputForm
              label="RFC"
              control={control}
              name="employeeRfc"
              required={false}
            />
            <InputForm
              label="CURP"
              control={control}
              name="employeeCurp"
              required={false}
            />
            <InputForm
              label="Periodicidad de pago"
              control={control}
              name="paymentId"
              required={false}
            />
            <InputNumber
              label="Salario"
              control={control}
              name="salary"
              mask="____.__"
              required={false}
            />
          </div>
          <p className="text-lg font-bold dark:text-white mt-10">Dirección</p>
          <div className="grid xl:grid-cols-4 gap-4 md:grid-cols-2 mt-5">
            <InputForm
              label="País"
              control={control}
              name="direction.country"
              required={false}
            />
            <InputForm
              label="Estado"
              control={control}
              name="direction.state"
              required={false}
            />
            <InputForm
              label="Municipio"
              control={control}
              name="direction.municipality"
              required={false}
            />
            <InputForm
              label="Localidad"
              control={control}
              name="direction.locality"
              required={false}
            />
            <InputForm
              label="Calle"
              control={control}
              name="direction.street"
              required={false}
            />
            <InputForm
              label="Colonia"
              control={control}
              name="direction.colony"
              required={false}
            />
            <InputNumber
              label="Código Postal"
              control={control}
              name="direction.stateCode"
              mask="_____"
              required={false}
            />
            <InputForm
              label="Número Exterior"
              control={control}
              name="direction.extNumber"
              required={false}
            />
            <InputForm
              label="Número Interior"
              control={control}
              name="direction.intNumber"
              required={false}
            />
          </div>
          <p className="text-lg font-bold dark:text-white mt-10">
            Información de acceso
            <span className="ml-2 text-sm font-normal text-gray-500 block">
              (Solo rellenar esta información si el usuario accedera al sistema)
            </span>
          </p>
          <div className="grid xl:grid-cols-4 gap-4 md:grid-cols-2 mt-5">
            <InputForm
              label="Correo electrónico"
              control={control}
              name="email"
              required={false}
              type="email"
            />
            <InputForm
              label="Contraseña"
              control={control}
              name="password"
              required={false}
            />
          </div>
          <div className="flex justify-end mt-5">
            <LoadingButton
              type="submit"
              label="Guardar"
              icon={<SaveIcon />}
              isSave={isPending}
            />
          </div>
        </form>
      </section>
    </>
  );
};
