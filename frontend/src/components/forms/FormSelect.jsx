import React from 'react';

/**
 * FormSelect Component
 * Reusable select dropdown with validation, error states, and accessibility
 * 
 * Props:
 * - label: string - Select label
 * - value: string - Selected value
 * - onChange: function - Change handler
 * - options: array - Array of { value, label } objects
 * - error: string - Error message to display
 * - disabled: boolean - Disable select - default: false
 * - required: boolean - Mark as required - default: false
 * - placeholder: string - Placeholder text
 * - isLoading: boolean - Show loading state - default: false
 * - icon: ReactNode - Icon to display on left - default: null
 */
export default function FormSelect({
  label,
  value,
  onChange,
  options = [],
  error,
  disabled = false,
  required = false,
  placeholder = 'Select an option',
  isLoading = false,
  icon,
}) {
  const hasError = error ? true : false;

  return (
    <div className="form-group">
      {label && (
        <label className="form-label">
          {label}
          {required && <span className="text-red-600 ml-1" aria-label="required">*</span>}
        </label>
      )}
      
      <div className="form-input-wrapper">
        {icon && <span className="form-input-icon">{icon}</span>}
        
        <select
          value={value}
          onChange={onChange}
          disabled={disabled || isLoading}
          required={required}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${label}-error` : undefined}
          className={`form-input form-select ${icon ? 'pl-10' : ''} ${
            hasError ? 'input-error' : ''
          }`}
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        
        {isLoading && (
          <div className="form-input-loading" aria-hidden="true">
            <svg className="spinner" viewBox="0 0 50 50">
              <circle cx="25" cy="25" r="20" fill="none" strokeWidth="4"></circle>
            </svg>
          </div>
        )}

        <div className="form-select-arrow" aria-hidden="true">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>

      {hasError && (
        <p id={`${label}-error`} className="form-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
