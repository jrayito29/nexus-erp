type BadgeProps = {
  label: string;
  type: BadgeType;
};

type BadgeType = "success" | "danger";

export const Badge = ({ label, type }: BadgeProps) => {
  if (type === "success")
    return (
      <div className="w-25 text-center bg-green-600 text-white border border-green-950 rounded">
        {label}
      </div>
    );

  return (
    <div className="w-25 text-center bg-red-600 text-white border border-red-950 rounded">
      {label}
    </div>
  );
};
