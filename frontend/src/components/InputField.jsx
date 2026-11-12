export default function InputField({
  label,
  name,
  value,
  onChange,
  placeholder,
  error,
  required = false,
  isTextArea = false,
  rows = 3,
}) {
  const baseClasses =
    "w-full rounded-lg border bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:ring-1";
  const stateClasses = error
    ? "border-red-500/80 focus:border-red-500 focus:ring-red-500/30"
    : "border-white/10 focus:border-indigo-500/50 focus:ring-indigo-500/30";

  return (
    <div className="space-y-1.5">
      {label && (
        <label className="flex items-center justify-between text-xs font-medium text-slate-300">
          <span>
            {label} {required && <span className="text-red-400 font-bold">*</span>}
          </span>
          {!required && <span className="text-[11px] text-slate-500 font-normal">Optional</span>}
        </label>
      )}

      {isTextArea ? (
        <textarea
          name={name}
          rows={rows}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`${baseClasses} ${stateClasses} resize-y`}
        />
      ) : (
        <input
          type="text"
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`${baseClasses} ${stateClasses}`}
        />
      )}

      {error && <p className="text-xs text-red-400 font-medium flex items-center gap-1">⚠️ {error}</p>}
    </div>
  );
}

