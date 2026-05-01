const InputField = ({
  label,
  type = "text",
  placeholder,
  register,
  error,
  rightIcon,
  onRightIconClick,
  value,
  onChange,
  name,
  required,
  className = ""
}) => {
  return (
    <div className={`flex flex-col gap-1.5 relative w-full ${className}`}>
      {label && <label className="text-sm font-medium text-slate-700">{label}</label>}
      <div className="relative w-full">
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          {...(register || {})}
          className={`w-full px-4 py-3 rounded-xl bg-slate-50 border ${
            error ? "border-rose-500" : "border-slate-200"
          } text-slate-900 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all ${
            rightIcon ? "pr-10" : ""
          }`}
        />
        {rightIcon && (
          <button
            type="button"
            onClick={onRightIconClick}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none flex items-center justify-center"
          >
            {rightIcon}
          </button>
        )}
      </div>
      {error && <span className="text-xs text-rose-500">{error}</span>}
    </div>
  );
};

export default InputField;
