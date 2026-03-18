import React from 'react';
import {
  AlertCircle,
  CheckCircle,
  XCircle,
  Info,
} from 'lucide-react';

/**
 * Alert Component
 * Accessible alert box with role and focus management
 * 
 * Props:
 * - type: 'success' | 'error' | 'warning' | 'info' - Alert type
 * - title: string - Alert heading
 * - message: string - Alert message
 * - onClose: function - Optional callback when alert is dismissed
 * - dismissible: boolean - Show close button - default: true
 */
export default function Alert({
  type = 'info',
  title,
  message,
  onClose,
  dismissible = true,
}) {
  const styles = {
    success: {
      bg: 'bg-green-50 dark:bg-green-900/20',
      border: 'border-green-200 dark:border-green-800',
      text: 'text-green-800 dark:text-green-200',
      icon: 'text-green-600 dark:text-green-400',
      Icon: CheckCircle,
    },
    error: {
      bg: 'bg-red-50 dark:bg-red-900/20',
      border: 'border-red-200 dark:border-red-800',
      text: 'text-red-800 dark:text-red-200',
      icon: 'text-red-600 dark:text-red-400',
      Icon: XCircle,
    },
    warning: {
      bg: 'bg-yellow-50 dark:bg-yellow-900/20',
      border: 'border-yellow-200 dark:border-yellow-800',
      text: 'text-yellow-800 dark:text-yellow-200',
      icon: 'text-yellow-600 dark:text-yellow-400',
      Icon: AlertCircle,
    },
    info: {
      bg: 'bg-blue-50 dark:bg-blue-900/20',
      border: 'border-blue-200 dark:border-blue-800',
      text: 'text-blue-800 dark:text-blue-200',
      icon: 'text-blue-600 dark:text-blue-400',
      Icon: Info,
    },
  };

  const { bg, border, text, icon, Icon } = styles[type];
  const role = type === 'error' ? 'alert' : 'status';

  return (
    <div
      className={`${bg} ${border} border rounded-lg p-4 mb-4 animate-slideDown`}
      role={role}
      aria-live="polite"
      aria-atomic="true"
    >
      <div className="flex items-start gap-3">
        <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${icon}`} />
        <div className="flex-1">
          {title && (
            <h3 className={`font-semibold text-sm ${text}`}>
              {title}
            </h3>
          )}
          {message && (
            <p className={`text-sm ${text} mt-1`}>
              {message}
            </p>
          )}
        </div>
        {dismissible && onClose && (
          <button
            onClick={onClose}
            className={`flex-shrink-0 ${text} hover:opacity-75 focus-ring`}
            aria-label="Dismiss alert"
          >
            <span className="sr-only">Dismiss</span>
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
