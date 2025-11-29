export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const formatDate = (dateString) => {
  if (!dateString) return 'Recently';
  const date = new Date(dateString);
  return new Intl.RelativeTimeFormat('en', { numeric: 'auto' }).format(
    -Math.round((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24)),
    'day'
  );
};

export const getCategoryIcon = (category) => {
  const icons = {
    food: '🍽️',
    transportation: '🚗',
    shopping: '🛍️',
    entertainment: '🎬',
    housing: '🏠',
    healthcare: '🏥',
    other: '📦',
  };
  return icons[category.toLowerCase()] || icons.other;
};
