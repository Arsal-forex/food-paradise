export default function FormField({
  label,
  id,
  error,
  required,
  children,
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-stone-300">
        {label}
        {required && <span className="text-ember"> *</span>}
      </label>
      <div className="mt-1.5">{children}</div>
      {error && <p className="mt-1 text-sm text-red-400">{error}</p>}
    </div>
  )
}

export const inputClass =
  'w-full rounded-lg border border-stone-700 bg-charcoal px-4 py-2.5 text-stone-100 placeholder:text-stone-500 focus:border-bbq-500 focus:outline-none focus:ring-1 focus:ring-bbq-500'
