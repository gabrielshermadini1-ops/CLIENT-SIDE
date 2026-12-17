import { calculateAverageScore } from './compareUtils.js';

const BRAND_ALIASES = [
  { match: /\b(iphone|apple)\b/i, brand: 'Apple' },
  { match: /\b(samsung|galaxy)\b/i, brand: 'Samsung' },
  { match: /\bnothing\b/i, brand: 'Nothing' },
  { match: /\b(xiaomi|redmi|poco)\b/i, brand: 'Xiaomi' },
  { match: /\b(google|pixel)\b/i, brand: 'Google' },
  { match: /\boneplus\b/i, brand: 'OnePlus' },
  { match: /\bhuawei\b/i, brand: 'Huawei' },
];

export function truncateText(value, maxLength) {
  const text = String(value ?? '').trim();
  if (text.length <= maxLength) {
    return { text, truncated: false };
  }
  return {
    text: `${text.slice(0, maxLength).trimEnd()}...`,
    truncated: true,
  };
}

export function extractBrand(name) {
  const text = String(name ?? '').trim();
  if (!text) return 'Other';

  for (const { match, brand } of BRAND_ALIASES) {
    if (match.test(text)) {
      return brand;
    }
  }

  return text.split(/\s+/)[0];
}

export function getAvailableBrands(products) {
  const set = new Set(products.map((p) => extractBrand(p.name)));
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

export function applyProductFilters(products, filters) {
  const {
    searchQuery = '',
    brand = 'all',
    condition = 'all',
    minPrice = '',
    maxPrice = '',
    minScore = 'all',
    sortBy = 'default',
  } = filters;

  const normalizedSearch = searchQuery.trim().toLowerCase();
  const minP = minPrice !== '' ? Number(minPrice) : null;
  const maxP = maxPrice !== '' ? Number(maxPrice) : null;
  const minS = minScore !== 'all' ? Number(minScore) : null;

  const filtered = products.filter((product) => {
    if (
      normalizedSearch &&
      !product.name?.toLowerCase().includes(normalizedSearch)
    ) {
      return false;
    }

    if (brand !== 'all' && extractBrand(product.name) !== brand) {
      return false;
    }

    if (
      condition !== 'all' &&
      String(product.condition ?? '').trim().toUpperCase() !== condition
    ) {
      return false;
    }

    const price = Number(product.price);
    if (minP !== null && Number.isFinite(minP) && price < minP) {
      return false;
    }
    if (maxP !== null && Number.isFinite(maxP) && price > maxP) {
      return false;
    }

    if (minS !== null && Number.isFinite(minS)) {
      const avg = calculateAverageScore(product);
      if (avg === null || avg < minS) {
        return false;
      }
    }

    return true;
  });

  if (sortBy === 'price-asc') {
    return [...filtered].sort((a, b) => Number(a.price) - Number(b.price));
  }
  if (sortBy === 'price-desc') {
    return [...filtered].sort((a, b) => Number(b.price) - Number(a.price));
  }
  if (sortBy === 'score-desc') {
    return [...filtered].sort(
      (a, b) =>
        (calculateAverageScore(b) ?? -1) - (calculateAverageScore(a) ?? -1)
    );
  }

  return filtered;
}
