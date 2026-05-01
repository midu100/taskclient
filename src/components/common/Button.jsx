const Button = ({
  children,
  type = "button",
  onClick,
  disabled,
  isLoading,
  variant = "primary",
  className = "",
}) => {
  const baseClasses = "flex justify-center items-center font-medium transition-all focus:outline-none disabled:opacity-70 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-600/20",
    secondary: "bg-slate-100 text-slate-600 hover:bg-slate-200",
    danger: "bg-rose-50 text-rose-600 hover:bg-rose-100",
    outline: "border border-slate-200 bg-white hover:bg-slate-50",
    icon: "bg-white text-slate-400 hover:text-blue-600 border border-slate-200 hover:border-blue-200"
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`${baseClasses} ${variants[variant] || variants.primary} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
