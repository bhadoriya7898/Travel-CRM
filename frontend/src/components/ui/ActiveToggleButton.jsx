/* eslint-disable react-hooks/rules-of-hooks */
import { useController } from "react-hook-form";
import { useEffect } from "react";

const ActiveToggleButton = ({
  id,
  control,
  label = "Active",
  className = "",
  onClick = () => { },
}) => {
  const { field } = useController({
    name: id,
    control,
  });

  const value = field.value || "inactive";

  useEffect(() => {
    if (!field.value) {
      field.onChange("inactive");
    }
  }, [field.value, field.onChange]);

  const isActive = value === "active";

  return (
    <div
      className={`flex items-center justify-between gap-4 ${className}`}
    >
      <span className="text-sm sm:text-base font-medium text-text-primary">
        {label}
      </span>

      <button
        type="button"
        onClick={() => {
          onClick();
          field.onChange(isActive ? "inactive" : "active");
        }}
        className={`
          relative inline-flex h-6 w-11 items-center 
          rounded-full transition-colors duration-300
          ${isActive ? "bg-primary" : "bg-gray-300"}
        `}
      >
        <span
          className={`
            inline-block h-5 w-5 transform rounded-full bg-white
            transition-transform duration-300 shadow
            ${isActive ? "translate-x-6" : "translate-x-1"}
          `}
        />
      </button>
    </div>
  );
};

export default ActiveToggleButton;