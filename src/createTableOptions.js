// Utility to create ECharts table options similar to the Python create_table_opts
// Usage: createTableOptions({ data, columns, columnFormatters, fontSize, hideFilterRow })

function renameColumnsIntoReadableFormat(columns) {
  // Example: 'client_id' => 'Client Id', 'avg_order_value' => 'Avg Order Value'
  return columns.map(col =>
    col
      .replace(/_/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase())
  );
}

export function createTableOptions({
  data,
  columns = null,
  columnFormatters = {},
  formatColumnNames = true,
  fontSize = '1rem',
  hideFilterRow = false,
}) {
  let tableData = [...data];
  let tableColumns = columns ? [...columns] : Object.keys(tableData[0] || {});

  // Apply column formatters
  if (columnFormatters) {
    tableData = tableData.map(row => {
      let newRow = { ...row };
      for (const col in columnFormatters) {
        if (newRow.hasOwnProperty(col)) {
          newRow[col] = columnFormatters[col](newRow[col], newRow);
        }
      }
      return newRow;
    });
  }

  // Format column names
  let displayColumns = formatColumnNames ? renameColumnsIntoReadableFormat(tableColumns) : tableColumns;

  // Convert data to array of arrays for ECharts
  const source = [displayColumns, ...tableData.map(row => tableColumns.map(col => row[col]))];

  return {
    dataset: { source },
    tooltip: {},
    grid: { containLabel: true },
    xAxis: { type: 'category', show: false },
    yAxis: { type: 'category', show: false },
    series: [{
      type: 'table',
      encode: { x: displayColumns, y: displayColumns }
    }],
    table: {
      headerStyle: {
        color: '#333',
        fontWeight: 'bold',
        background: '#f3f4f6',
        fontSize,
      },
      cellStyle: {
        color: '#444',
        background: '#fff',
        fontSize,
      },
      hideFilterRow,
    }
  };
}
