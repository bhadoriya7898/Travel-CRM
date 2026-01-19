const InputBox = ({
  children,
  label,
  id,
  register,
  type = "text",
  placeholder = "",
  className,
  bg = "bg-white",
  isfrezz = false,
  pattern,
  defaultValue,
  registerOptions = {},
  multiple = false,
  min = "0",
  max = "",
  list = [],
  onBlur,
  errorMessage,
}) => {
  const hasList = list && list.length > 0;
  return (
    <div className="flex flex-col items-start">
      <div
        className={`relative bg-inherit min-w-[200px] w-fit h-[54px] border-1 border-border-color rounded-xl p-2 ${className} ${bg}`}
      >
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          defaultValue={defaultValue}
          {...register(id, {
            pattern: pattern || undefined,
            ...registerOptions,
          })}
          className={`w-full h-full p-2 focus:outline-none focus:bg-none accent-primary ${bg}`}
          disabled={isfrezz}
          multiple={multiple}
          min={min}
          max={max}
          list={list.length > 0 ? `${id}-list` : undefined}
          onBlur={onBlur || undefined}
          {...(hasList
            ? { list: `${id}-list`, autoComplete: "off" }
            : { autoComplete: "on" })}
          // autoComplete={list?.length > 0 ? "off" : "on"}
        />
        <label
          htmlFor={id}
          className={`absolute -top-4 left-4  w-auto whitespace-normal text-text-secondary  ${bg} `}
        >
          {label}{" "}
          {registerOptions.required && <span className="text-red-500">*</span>}
        </label>

        {children}

        {list.length > 0 && (
          <datalist id={`${id}-list`}>
            {list.map((item) => (
              <option key={item} value={item} />
            ))}
          </datalist>
        )}
      </div>

      {errorMessage ? (
        <span className="text-red-500 text-xs block pl-1.5">
          {errorMessage}
        </span>
      ) : (
        ""
      )}
    </div>
  );
};

export default InputBox;
