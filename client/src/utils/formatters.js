export const formatPrice = (price) => {
  if (price === 0 || price === null || price === undefined) return 'Grátis'
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(price)
}

export const formatRating = (rating) => {
  if (!rating) return '0.0'
  return parseFloat(rating).toFixed(1)
}

export const formatNumber = (num) => {
  if (!num) return '0'
  if (num >= 1000) return `${(num / 1000).toFixed(1)}k`
  return num.toString()
}

export const slugify = (text) => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export const truncateText = (text, maxLength = 150) => {
  if (!text) return ''
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength).trim() + '...'
}

export const getCategoryColor = (category) => {
  const colors = {
    codificacao: 'bg-blue-100 text-blue-700',
    editor: 'bg-purple-100 text-purple-700',
    fullstack: 'bg-green-100 text-green-700',
    terminal: 'bg-orange-100 text-orange-700',
    frontend: 'bg-pink-100 text-pink-700',
    agente: 'bg-indigo-100 text-indigo-700',
  }
  return colors[category] || 'bg-gray-100 text-gray-700'
}

export const getCategoryIcon = (category) => {
  const icons = {
    codificacao: 'Code',
    editor: 'Layout',
    fullstack: 'Layers',
    terminal: 'Terminal',
    frontend: 'FileCode',
    agente: 'Bot',
  }
  return icons[category] || 'FileCode'
}