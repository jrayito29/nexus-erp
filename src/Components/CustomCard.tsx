import { Card as FlowCard } from "flowbite-react";
import { UserIcon } from "../Icons/UserIcon";

type CardProps = {
  label: string;
  data: number;
};

export const Card = ({ label, data }: CardProps) => {
  return (
    <FlowCard>
      <h5 className="text-md font-bold tracking-tight text-gray-900 dark:text-white flex justify-between">
        <span>{label}</span>
        <UserIcon />
      </h5>
      <p className="text-2xl font-bold tracking-tight text-gray-700 dark:text-gray-400">
        {data}
      </p>
    </FlowCard>
  );
};

export const ContainerCards = ({ children }: { children: React.ReactNode }) => {
  return <div className="grid grid-cols-4 gap-2">{children}</div>;
};
