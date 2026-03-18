/**
 * filterUtils.js
 * Utility functions for filtering, searching, and sorting data
 */

/**
 * Search through an array of objects
 * @param {Array} items - Array of objects to search
 * @param {string} query - Search query
 * @param {Array} searchFields - Fields to search in
 * @returns {Array} Filtered items
 */
export function searchItems(items, query, searchFields = []) {
  if (!query || !searchFields.length) return items;

  const lowercaseQuery = query.toLowerCase();
  return items.filter(item =>
    searchFields.some(field => {
      const value = getNestedValue(item, field);
      return value && String(value).toLowerCase().includes(lowercaseQuery);
    })
  );
}

/**
 * Filter items based on filter criteria
 * @param {Array} items - Array of objects to filter
 * @param {Object} filters - Filter criteria { fieldName: value }
 * @returns {Array} Filtered items
 */
export function filterItems(items, filters) {
  if (!filters || Object.keys(filters).length === 0) return items;

  return items.filter(item => {
    return Object.entries(filters).every(([field, value]) => {
      if (!value) return true;
      const itemValue = getNestedValue(item, field);
      return itemValue === value || String(itemValue).toLowerCase() === String(value).toLowerCase();
    });
  });
}

/**
 * Sort items by a field
 * @param {Array} items - Array of objects to sort
 * @param {string} field - Field to sort by
 * @param {string} order - 'asc' or 'desc'
 * @returns {Array} Sorted items
 */
export function sortItems(items, field, order = 'asc') {
  if (!field) return items;

  const sorted = [...items].sort((a, b) => {
    const aValue = getNestedValue(a, field);
    const bValue = getNestedValue(b, field);

    if (aValue === null || aValue === undefined) return 1;
    if (bValue === null || bValue === undefined) return -1;

    if (typeof aValue === 'string') {
      return order === 'asc'
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }

    return order === 'asc' ? aValue - bValue : bValue - aValue;
  });

  return sorted;
}

/**
 * Get nested value from object using dot notation
 * @param {Object} obj - Object to get value from
 * @param {string} path - Path to value (e.g., 'user.name')
 * @returns {*} Value or undefined
 */
export function getNestedValue(obj, path) {
  return path.split('.').reduce((current, prop) => current?.[prop], obj);
}

/**
 * Apply multiple filters and search to items
 * @param {Array} items - Items to filter
 * @param {string} searchQuery - Search query
 * @param {Array} searchFields - Fields to search in
 * @param {Object} filters - Filter criteria
 * @param {string} sortBy - Field to sort by
 * @param {string} sortOrder - 'asc' or 'desc'
 * @returns {Array} Filtered result
 */
export function applyFilters(
  items,
  searchQuery = '',
  searchFields = [],
  filters = {},
  sortBy = '',
  sortOrder = 'asc'
) {
  let result = items;

  // Apply search
  if (searchQuery && searchFields.length > 0) {
    result = searchItems(result, searchQuery, searchFields);
  }

  // Apply filters
  if (filters && Object.keys(filters).length > 0) {
    result = filterItems(result, filters);
  }

  // Apply sort
  if (sortBy) {
    result = sortItems(result, sortBy, sortOrder);
  }

  return result;
}

/**
 * Pagination helper
 * @param {Array} items - Items to paginate
 * @param {number} page - Page number (0-indexed)
 * @param {number} pageSize - Items per page
 * @returns {Object} { items, total, page, pageSize, totalPages }
 */
export function paginate(items, page = 0, pageSize = 10) {
  const total = items.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = page * pageSize;
  const end = start + pageSize;

  return {
    items: items.slice(start, end),
    total,
    page,
    pageSize,
    totalPages,
    hasNextPage: page < totalPages - 1,
    hasPrevPage: page > 0,
  };
}
