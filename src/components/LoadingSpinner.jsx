export default function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-stone-700 border-t-bbq-500" />
      <p className="mt-4 text-sm text-stone-400">{label}</p>
    </div>
  )
}
