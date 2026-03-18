import { useState, useCallback } from 'react';

/**
 * useLoader Hook
 * Manages loading states for async operations
 * 
 * Usage:
 * const { isLoading, startLoading, stopLoading, withLoading } = useLoader();
 * 
 * // Manual loading control
 * startLoading();
 * // ... do work
 * stopLoading();
 * 
 * // Or use wrapper function
 * const handleSubmit = withLoading(async () => {
 *   await someAsyncCall();
 * });
 */
export function useLoader() {
  const [isLoading, setIsLoading] = useState(false);

  const startLoading = useCallback(() => {
    setIsLoading(true);
  }, []);

  const stopLoading = useCallback(() => {
    setIsLoading(false);
  }, []);

  const withLoading = useCallback((asyncFn) => {
    return async (...args) => {
      setIsLoading(true);
      try {
        return await asyncFn(...args);
      } finally {
        setIsLoading(false);
      }
    };
  }, []);

  return { isLoading, startLoading, stopLoading, withLoading };
}

/**
 * useFieldLoader Hook
 * Manages loading states for individual form fields
 */
export function useFieldLoader(initialFields = {}) {
  const [loadingFields, setLoadingFields] = useState(initialFields);

  const setFieldLoading = useCallback((field, isLoading) => {
    setLoadingFields(prev => ({ ...prev, [field]: isLoading }));
  }, []);

  const isFieldLoading = useCallback((field) => {
    return loadingFields[field] || false;
  }, [loadingFields]);

  return { loadingFields, setFieldLoading, isFieldLoading };
}

export default useLoader;
