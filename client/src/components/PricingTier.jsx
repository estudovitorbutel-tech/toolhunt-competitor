import { Check, Crown, ArrowRight } from 'lucide-react'

export default function PricingTier({ tier, isPopular = false }) {
  const features = typeof tier.features === 'string' ? JSON.parse(tier.features || '[]') : (tier.features || [])

  return (
    <div className={`relative p-6 rounded-2xl border ${isPopular
      ? 'border-blue-500 bg-blue-50 shadow-xl'
      : 'border-gray-100 bg-white shadow-sm'}
      transition-all hover:shadow-lg duration-200`}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
          <Crown className="w-3 h-3 inline mr-1" /> Mais Popular
        </div>
      )}

      <h3 className="text-lg font-bold text-gray-900 mb-2">{tier.name}</h3>

      <div className="mb-6">
        <span className="text-3xl font-bold text-gray-900">
          ${tier.price_monthly || 0}
        </span>
        {tier.price_monthly > 0 && (
          <span className="text-sm text-gray-500">/mês</span>
        )}
        {tier.price_monthly === 0 && (
          <span className="text-sm text-gray-500 ml-1">para sempre</span>
        )}
      </div>

      <ul className="space-y-3 mb-6">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
            <Check className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <button
        className={`w-full py-3 rounded-lg font-semibold text-sm transition-all ${
          isPopular
            ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25 hover:bg-blue-700 transform hover:scale-[1.02]'
            : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:border-blue-200'
        }`}
      >
        {isPopular ? 'Escolher Plano' : 'Saiba mais'}
        <ArrowRight className="w-4 h-4 inline ml-1" />
      </button>
    </div>
  )
}