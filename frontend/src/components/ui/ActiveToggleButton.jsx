/* eslint-disable react-hooks/rules-of-hooks */
import { Controller } from "react-hook-form";
import { useEffect } from "react";

const ActiveToggleButton = ({
  id,
  control,
  label = "Active",
  className,
  onClick = () => {},
}) => {
  return (
    <Controller
      control={control}
      name={id}
      render={({ field }) => {
        const value = field.value || "inactive";
        useEffect(() => {
          if (!field.value) {
            field.onChange("inactive");
          }
        }, [field]);
        return (
          <div
            className={`flex items-center justify-between w-full min-w-sm p-2 ${className}`}
          >
            <span className="text-lg font-semibold">{label}</span>

            <button
              type="button"
              onClick={() => {
                onClick();
                field.onChange(value === "active" ? "inactive" : "active");
              }}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 cursor-pointer 
                ${value === "active" ? "bg-primary" : "bg-gray-300"}`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white  transition-transform duration-300  
                  ${value === "active" ? "translate-x-6" : "translate-x-1"}`}
              />
            </button>
          </div>
        );
      }}
    />
  );
};

export default ActiveToggleButton;
