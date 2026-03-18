import React from 'react';

/**
 * FormInput Component
 * Reusable text input with validation, error states, loading feedback, and accessibility
 * 
 * Props:
 * - label: string - Input label
 * - placeholder: string - Input placeholder
 * - value: string - Input value
 * - onChange: function - Change handler
 * - type: string - Input type (text, email, password, etc.) - default: 'text'
 * - error: string - Error message to display
 * - isLoading: boolean - Show loading state - default: false
 * - disabled: boolean - Disable input - default: false
 * - required: boolean - Mark as required - default: false
 * - icon: ReactNode - Icon to display on left - default: null
 * - autoComplete: string - Autocomplete attribute
 * - onBlur: function - Blur handler for validation
 * - pattern: string - HTML pattern for validation
 */
export default function FormInput({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  error,
  isLoading = false,
  disabled = false,
  required = false,
  icon,
  autoComplete,
  onBlur,
  pattern,
}) {
  const hasError = error ? true : false;
  const isValid = value && !hasError;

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
        
        <input
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          disabled={disabled || isLoading}
          required={required}
          autoComplete={autoComplete}
          pattern={pattern}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${label}-error` : undefined}
          className={`form-input ${icon ? 'pl-10' : ''} ${
            hasError ? 'input-error' : isValid ? 'input-valid' : ''
          } ${isLoading ? 'input-loading' : ''}`}
        />
        
        {isLoading && (
          <div className="form-input-loading" aria-hidden="true">
            <svg className="spinner" viewBox="0 0 50 50">
              <circle cx="25" cy="25" r="20" fill="none" strokeWidth="4"></circle>
            </svg>
          </div>
        )}
        
        {isValid && !isLoading && (
          <div className="form-input-success" aria-hidden="true">
            <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
        )}
      </div>

      {hasError && (
        <p id={`${label}-error`} className="form-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
