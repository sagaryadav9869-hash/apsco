import React, { useState } from 'react';

/**
 * FormTextarea Component
 * Reusable textarea with validation, error states, character count, and accessibility
 * 
 * Props:
 * - label: string - Textarea label
 * - placeholder: string - Textarea placeholder
 * - value: string - Textarea value
 * - onChange: function - Change handler
 * - error: string - Error message to display
 * - isLoading: boolean - Show loading state - default: false
 * - disabled: boolean - Disable textarea - default: false
 * - required: boolean - Mark as required - default: false
 * - maxLength: number - Max character count
 * - minRows: number - Minimum rows - default: 4
 * - showCharCount: boolean - Show character count - default: true
 */
export default function FormTextarea({
  label,
  placeholder,
  value,
  onChange,
  error,
  isLoading = false,
  disabled = false,
  required = false,
  maxLength,
  minRows = 4,
  showCharCount = true,
}) {
  const [charCount, setCharCount] = useState(value?.length || 0);
  const hasError = error ? true : false;

  const handleChange = (e) => {
    const newValue = e.target.value;
    if (maxLength && newValue.length > maxLength) return;
    
    setCharCount(newValue.length);
    onChange(e);
  };

  return (
    <div className="form-group">
      {label && (
        <label className="form-label">
          {label}
          {required && <span className="text-red-600 ml-1" aria-label="required">*</span>}
        </label>
      )}
      
      <div className="form-textarea-wrapper">
        <textarea
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled || isLoading}
          required={required}
          maxLength={maxLength}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${label}-error` : undefined}
          style={{ minHeight: `${minRows * 1.5}rem` }}
          className={`form-textarea ${hasError ? 'textarea-error' : ''} ${
            isLoading ? 'opacity-75 cursor-not-allowed' : ''
          }`}
        />
        
        {isLoading && (
          <div className="form-textarea-loading" aria-hidden="true">
            <svg className="spinner w-5 h-5" viewBox="0 0 50 50">
              <circle cx="25" cy="25" r="20" fill="none" strokeWidth="4"></circle>
            </svg>
          </div>
        )}
      </div>

      <div className="form-textarea-footer">
        {hasError ? (
          <p id={`${label}-error`} className="form-error" role="alert">
            {error}
          </p>
        ) : (
          showCharCount && (
            <p className="text-sm text-gray-500">
              {charCount}{maxLength ? ` / ${maxLength}` : ''} characters
            </p>
          )
        )}
      </div>
    </div>
  );
}
