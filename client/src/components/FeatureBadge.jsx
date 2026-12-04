export default function FeatureBadge({ feature, available = true }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
      available
        ? 'bg-green-50 text-green-700 border border-green-100'
        : 'bg-gray-50 text-gray-500 border border-gray-100'
    }`}>
      {available ? '✓' : '✗'}
      {feature}
    </span>
  )
}