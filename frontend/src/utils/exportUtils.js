/**
 * exportUtils.js
 * Utilities for exporting data to CSV and other formats
 */

/**
 * Convert array of objects to CSV string
 * @param {Array} data - Array of objects to export
 * @param {Array} columns - Column headers (optional)
 * @returns {string} CSV formatted string
 */
export function convertToCSV(data, columns = null) {
  if (!data || data.length === 0) return '';

  // Get columns from first object if not provided
  const headers = columns || Object.keys(data[0]);

  // Create CSV header
  const csvHeaders = headers
    .map(header => `"${String(header).replace(/"/g, '""')}"`)
    .join(',');

  // Create CSV rows
  const csvRows = data.map(row =>
    headers
      .map(header => {
        const value = getNestedValue(row, header);
        const stringValue = String(value || '');
        return `"${stringValue.replace(/"/g, '""')}"`;
      })
      .join(',')
  );

  return [csvHeaders, ...csvRows].join('\n');
}

/**
 * Download CSV file
 * @param {Array} data - Array of objects to export
 * @param {string} filename - Output filename
 * @param {Array} columns - Column headers (optional)
 */
export function downloadCSV(data, filename = 'export.csv', columns = null) {
  const csv = convertToCSV(data, columns);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Export data with formatted dates and specific columns
 * @param {Array} data - Data to export
 * @param {Array} columns - Columns to include
 * @param {string} filename - Output filename
 * @param {Object} formatters - Custom formatters for columns
 */
export function exportToCSV(data, columns, filename = 'export.csv', formatters = {}) {
  const formattedData = data.map(row => {
    const formattedRow = {};
    columns.forEach(col => {
      const value = getNestedValue(row, col.key);
      formattedRow[col.label] = formatters[col.key]
        ? formatters[col.key](value)
        : value;
    });
    return formattedRow;
  });

  downloadCSV(formattedData, filename, columns.map(c => c.label));
}

/**
 * Create a table as printable HTML
 * @param {Array} data - Data to print
 * @param {Array} columns - Column definitions
 * @param {string} title - Table title
 * @returns {string} HTML string
 */
export function createPrintableHTML(data, columns, title = '') {
  let html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>${title}</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          margin: 20px;
          color: #333;
        }
        h1 {
          text-align: center;
          color: #C8102E;
          margin-bottom: 20px;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          background: white;
        }
        th {
          background-color: #C8102E;
          color: white;
          padding: 12px;
          text-align: left;
          font-weight: bold;
          border: 1px solid #ddd;
        }
        td {
          padding: 10px;
          border: 1px solid #ddd;
        }
        tr:nth-child(even) {
          background-color: #f9f9f9;
        }
        tr:hover {
          background-color: #f0f0f0;
        }
        @media print {
          body { margin: 0; }
          table { page-break-inside: avoid; }
        }
      </style>
    </head>
    <body>
  `;

  if (title) {
    html += `<h1>${title}</h1>`;
  }

  html += '<table><thead><tr>';
  columns.forEach(col => {
    html += `<th>${col.label}</th>`;
  });
  html += '</tr></thead><tbody>';

  data.forEach(row => {
    html += '<tr>';
    columns.forEach(col => {
      const value = getNestedValue(row, col.key);
      html += `<td>${value || '-'}</td>`;
    });
    html += '</tr>';
  });

  html += '</tbody></table></body></html>';
  return html;
}

/**
 * Print data as table
 * @param {Array} data - Data to print
 * @param {Array} columns - Column definitions
 * @param {string} title - Table title
 */
export function printData(data, columns, title = '') {
  const printWindow = window.open('', '', 'height=600,width=800');
  const html = createPrintableHTML(data, columns, title);

  printWindow.document.write(html);
  printWindow.document.close();

  setTimeout(() => {
    printWindow.print();
  }, 250);
}

/**
 * Get nested value from object using dot notation
 * @param {Object} obj - Object to get value from
 * @param {string} path - Path to value (e.g., 'user.name')
 * @returns {*} Value or undefined
 */
function getNestedValue(obj, path) {
  return path.split('.').reduce((current, prop) => current?.[prop], obj);
}
