export default function Input({
  label,
  name,
  type = "text",
  placeholder = "",
  required = false,
  value,
  onChange,
  error,
  multiline = false,
  minLength,
  maxLength,
  pattern,
  autoComplete,
  inputMode
}) {
  return (
    <div className="sunnext-input-group">
      <label htmlFor={name}>
        {label}
        {required && <span> *</span>}
      </label>

      {multiline ? (
        <textarea
          id={name}
          name={name}
          placeholder={placeholder}
          required={required}
          value={value}
          onChange={onChange}
          minLength={minLength}
          maxLength={maxLength}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          required={required}
          value={value}
          onChange={onChange}
          minLength={minLength}
          maxLength={maxLength}
          pattern={pattern}
          autoComplete={autoComplete}
          inputMode={inputMode}
        />
      )}

      {error && (
        <small className="sunnext-error">
          {error}
        </small>
      )}
    </div>
  );
}