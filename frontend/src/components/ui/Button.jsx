const Button = ({
  children,
  className = "",
  type = "button",
  onClick,
  disabled = false,
  loading = false,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={type === "submit" ? loading : disabled}
      className={`inline-flex items-center gap-2 bg-accent  py-[10px] px-[15px] rounded-[10px] cursor-pointer min-w-fit   text-[16px] font-outfit font-medium text-center ${className}`}
    >
      {type === "submit" ? (loading ? "Loading ..." : children) : children}
    </button>
  );
};

export default Button;
