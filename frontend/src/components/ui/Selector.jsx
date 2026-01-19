// /* eslint-disable react-hooks/rules-of-hooks */
import { useEffect, useState } from "react";
import { Controller } from "react-hook-form";
import { IoIosArrowDown } from "react-icons/io";
const Selector = ({
  control,
  id,
  label = "",
  options = [],
  bg = "",
  defaultValue = null,
  multiple = false,
  required = false,
  onChange = () => {},
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Controller
      name={id}
      control={control}
      defaultValue={defaultValue || (multiple ? [] : "")}
      rules={{
        required: required ? `${label} is required` : false,
      }}
      render={({ field, fieldState }) => {
        useEffect(() => {
          if (
            options.length > 0 &&
            field.value !== defaultValue &&
            field.value !== undefined &&
            defaultValue !== null &&
            defaultValue !== undefined
          ) {
            field.onChange(defaultValue);
          } else if (!multiple && !field.value && options.length > 0) {
            field.onChange(options[0].value);
          }
        }, [options]);

        const selectedValues = multiple
          ? field.value || []
          : [field.value].filter(Boolean);

        const displayLabel = multiple
          ? selectedValues
              .map(
                (val) => options.find((opt) => opt.value === val)?.label || val
              )
              .join(", ")
          : options.find((opt) => opt.value === field.value)?.label || "";

        return (
          <div className="relative min-w-[210px] cursor-pointer">
            {label && (
              <label
                className={`absolute -top-3 left-2 bg-white px-1 text-sm text-text-secondary ${bg}`}
              >
                {label} {required && <span className="text-red-500">*</span>}
              </label>
            )}

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className={`border border-border-color rounded-[10px] min-h-[40px] capitalize w-full bg-white flex justify-between items-center cursor-pointer p-[14px] ${bg} ${
                fieldState.error ? "border-red-500" : ""
              }`}
            >
              <h1>{displayLabel || "Select..."}</h1>
              <span>
                <IoIosArrowDown />
              </span>
            </button>

            {fieldState.error && (
              <p className="text-xs text-red-600 mt-1">
                {fieldState.error.message}
              </p>
            )}

            {isOpen && options.length > 0 && (
              <div className="absolute mt-2 w-full bg-white border rounded-lg p-2 z-50 flex flex-col gap-[10px] max-h-[200px] overflow-y-auto">
                {options.map((option) => {
                  const isSelected = multiple
                    ? selectedValues.includes(option.value)
                    : field.value === option.value;

                  return (
                    <div
                      key={option.value}
                      onClick={() => {
                        if (multiple) {
                          const newValue = isSelected
                            ? selectedValues.filter((v) => v !== option.value)
                            : [...selectedValues, option.value];
                          field.onChange(newValue);
                          onChange(newValue);
                        } else {
                          field.onChange(option.value);
                          onChange(option.value);
                          setIsOpen(false);
                        }
                      }}
                      className={`px-4 py-2 rounded cursor-pointer capitalize ${
                        isSelected
                          ? "bg-primary text-white"
                          : "hover:bg-gray-100"
                      }`}
                    >
                      {option.label}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      }}
    />
  );
};

export default Selector;
