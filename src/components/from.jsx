// src/components/InputField.jsx
/**
 * @param {object} props
 * @param {string} props.label - The label for the input field.
 * @param {string} props.name - The name attribute for the input field.
 * @param {string} [props.type='text'] - The type of input field (e.g., 'text', 'email', 'password').
 * @param {string} [props.placeholder] - The placeholder text for the input field.
 * @param {object} [props.register] - The register function from react-hook-form.
 * @param {object} [props.error] - The error object for the input field from react-hook-form.
 * @param {string} [props.className] - Additional CSS classes for the input container.
 */
function InputField({ label, name, type = 'text', placeholder, register, error, className = '' }) {
  return (
    <div className={`mb-4 ${className}`}>
      <label htmlFor={name} className="block text-neutral-dark text-sm font-semibold mb-2">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          placeholder={placeholder}
          {...(register && register(name))}
          className={`shadow appearance-none border rounded w-full py-3 px-4 text-neutral-dark leading-tight focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 ${
            error ? 'border-red-500' : 'border-gray-300'
          }`}
          rows="5"
        ></textarea>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          {...(register && register(name))}
          className={`shadow appearance-none border rounded w-full py-3 px-4 text-neutral-dark leading-tight focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 ${
            error ? 'border-red-500' : 'border-gray-300'
          }`}
        />
      )}
      {error && <p className="text-red-500 text-xs italic mt-1">{error.message}</p>}
    </div>
  );
}

export default InputField;