import React, { useState, useCallback } from 'react';
import { Search, X, ChevronDown } from 'lucide-react';

/**
 * SearchFilter Component
 * Reusable search, filter, and sort UI for tables and lists
 * 
 * Props:
 * - onSearchChange: function - Callback when search input changes
 * - onFilterChange: function - Callback when filters change
 * - onSortChange: function - Callback when sort changes
 * - filterOptions: array - Array of { id, label, type, values: [{ value, label }] }
 * - sortOptions: array - Array of { id, label } for sort columns
 * - searchPlaceholder: string - Search input placeholder
 * - initialFilters: object - Initial filter state
 */
export default function SearchFilter({
  onSearchChange,
  onFilterChange,
  onSortChange,
  filterOptions = [],
  sortOptions = [],
  searchPlaceholder = 'Search...',
  initialFilters = {},
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState(initialFilters);
  const [sortBy, setSortBy] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const [showFilters, setShowFilters] = useState(false);

  // Handle search change
  const handleSearchChange = useCallback((e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearchChange?.(value);
  }, [onSearchChange]);

  // Handle filter change
  const handleFilterChange = useCallback((filterId, value) => {
    const newFilters = { ...filters, [filterId]: value };
    setFilters(newFilters);
    onFilterChange?.(newFilters);
  }, [filters, onFilterChange]);

  // Handle sort change
  const handleSortChange = useCallback((id) => {
    const newOrder = sortBy === id && sortOrder === 'asc' ? 'desc' : 'asc';
    setSortBy(id);
    setSortOrder(newOrder);
    onSortChange?.({ id, order: newOrder });
  }, [sortBy, sortOrder, onSortChange]);

  // Clear all filters
  const handleClearFilters = useCallback(() => {
    setSearchTerm('');
    setFilters({});
    setSortBy('');
    setSortOrder('asc');
    onSearchChange?.('');
    onFilterChange?.({});
    onSortChange?.(null);
  }, [onSearchChange, onFilterChange, onSortChange]);

  const hasActiveFilters =
    searchTerm ||
    Object.values(filters).some(v => v) ||
    sortBy;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 mb-6 space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder={searchPlaceholder}
          value={searchTerm}
          onChange={handleSearchChange}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 dark:bg-gray-700 dark:text-white"
          aria-label="Search"
        />
        {searchTerm && (
          <button
            onClick={() => {
              setSearchTerm('');
              onSearchChange?.('');
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Filters Toggle + Active Count */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          aria-expanded={showFilters}
        >
          <span>Filters & Sort</span>
          {hasActiveFilters && (
            <span className="bg-red-500 text-white rounded-full px-2 py-0.5 text-xs font-bold">
              {(searchTerm ? 1 : 0) + Object.values(filters).filter(v => v).length}
            </span>
          )}
          <ChevronDown
            className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`}
          />
        </button>

        {hasActiveFilters && (
          <button
            onClick={handleClearFilters}
            className="text-sm text-red-600 dark:text-red-400 hover:underline"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700 animate-slideDown">
          {/* Dynamic Filters */}
          {filterOptions.map(filterOption => (
            <div key={filterOption.id}>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                {filterOption.label}
              </label>
              <select
                value={filters[filterOption.id] || ''}
                onChange={(e) => handleFilterChange(filterOption.id, e.target.value)}
                className="w-full px-2 py-1.5 border border-gray-300 dark:border-gray-600 rounded text-sm dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="">All</option>
                {filterOption.values.map(v => (
                  <option key={v.value} value={v.value}>
                    {v.label}
                  </option>
                ))}
              </select>
            </div>
          ))}

          {/* Sort */}
          {sortOptions.length > 0 && (
            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value)}
                className="w-full px-2 py-1.5 border border-gray-300 dark:border-gray-600 rounded text-sm dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="">Default</option>
                {sortOptions.map(option => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Sort Order */}
          {sortBy && (
            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                Order
              </label>
              <select
                value={sortOrder}
                onChange={(e) => {
                  setSortOrder(e.target.value);
                  onSortChange?.({ id: sortBy, order: e.target.value });
                }}
                className="w-full px-2 py-1.5 border border-gray-300 dark:border-gray-600 rounded text-sm dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="asc">Ascending</option>
                <option value="desc">Descending</option>
              </select>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
