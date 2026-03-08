export const filterProducts = (products, filters) => {
  let filtered = [...products];

  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower)
    );
  }

  if (filters.category) {
    filtered = filtered.filter((p) => p.category === filters.category);
  }

  if (filters.minPrice !== undefined) {
    filtered = filtered.filter((p) => p.price >= filters.minPrice);
  }

  if (filters.maxPrice !== undefined) {
    filtered = filtered.filter((p) => p.price <= filters.maxPrice);
  }

  if (filters.minRating !== undefined) {
    filtered = filtered.filter((p) => p.rating >= filters.minRating);
  }

  if (filters.inStock) {
    filtered = filtered.filter((p) => p.inStock);
  }

  // Sort
  if (filters.sort === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (filters.sort === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (filters.sort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (filters.sort === 'newest') {
    filtered.sort((a, b) => b.id - a.id);
  }

  return filtered;
};
