import { Button, Spinner, type ButtonProps } from "flowbite-react";
import type { JSX } from "react";

type LoadingButtonProps = {
  label: string;
  icon: JSX.Element;
  isSave: boolean;
};

export const LoadingButton = ({
  ...props
}: LoadingButtonProps & ButtonProps) => {
  const { label, icon, isSave, ...buttonProps } = props;
  return (
    <Button {...buttonProps} disabled={isSave}>
      {isSave && <Spinner size="sm" className="me-3" light />}
      {!isSave && icon}
      <span className="ms-2">{label}</span>
    </Button>
  );
};
