export default function Button({
  children,
  type = "button",
  variant = "primary",
  className = "",
  onClick = undefined,
}) {
  const variantStyles = {
    primary:
      "bg-[#013050] text-white hover:bg-[#2b6cb0] focus-visible:outline-[#013050]",
    secondary:
      "border border-[#013050] bg-transparent text-[#013050] hover:bg-[#2b6cb0] hover:border-[#2b6cb0] hover:text-white focus-visible:outline-[#2b6cb0]",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
        variantStyles[variant] || variantStyles.primary
      } ${className}`}
    >
      {children}
    </button>
  );
}