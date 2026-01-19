import { useState } from "react";
import { FaAngleDown } from "react-icons/fa6";
import { useSelector } from "react-redux";

const SelectorBox = ({
  id,
  label,
  required = false,
  options = [],
  value,
  onChange,
  className = "",
  // open,
  // setOpen,
  disabled = false,
  register,
}) => {
  const { user } = useSelector((state) => state.auth);
  const [open,setOpen] = useState(false)
  const filteredOptions = options.filter(({ label }) =>
    user?.userType === "Admin" ? true : label !== "Admin"
  );
  return (
    <div className={`relative w-full ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="absolute -top-3 left-2 bg-white px-1 text-sm text-text-secondary"
        >
          {label}
        </label>
      )}

      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen(!open)}
        className="border border-border-color rounded-[10px] min-h-[40px] w-full bg-white flex justify-between items-center p-[14px]"
      >
        {filteredOptions.find((opt) => opt.value === value)?.label ||
          "Select..."}{" "}
        <FaAngleDown />
      </button>

      {open && (
        <div className="absolute mt-2 w-full bg-white border border-gray-300 rounded-lg  p-2 z-50 flex flex-col gap-[10px]">
          {filteredOptions.map((option) => (
            <div
              key={option.value}
              onClick={() => {
                setOpen(false);
                onChange(option.value);
              }}
              className={`px-4 py-2 rounded cursor-pointer ${
                value === option.value
                  ? "bg-primary text-white"
                  : "hover:bg-gray-100"
              }`}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
      <input
        type="hidden"
        value={value || ""}
        {...register(id, { required })}
      />
    </div>
  );
};

export default SelectorBox;
