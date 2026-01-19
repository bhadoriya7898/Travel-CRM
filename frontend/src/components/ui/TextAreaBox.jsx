const TextAreaBox = ({
  children,
  label,
  id,
  register,
  required = false,
  type = "text",
  placeholder = "",
  className,
  bg = "bg-white",
}) => {
  return (
    <div
      className={`relative bg-inherit w-auto h-[93px] border-1 border-border-color rounded-xl p-2 ${className} ${bg}`}
    >
      <textarea
        id={id}
        type={type}
        placeholder={placeholder}
        {...register(id, { required })}
        className={`w-full h-full p-2 focus:outline-none focus:bg-none resize-none ${bg}`}
      />
      <label
        htmlFor={id}
        className={`absolute -top-4 left-4  w-auto whitespace-normal text-text-secondary  ${bg} `}
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
};

export default TextAreaBox;
