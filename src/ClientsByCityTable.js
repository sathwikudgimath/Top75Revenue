import React from 'react';
import ChartMenuIcons from './ChartMenuIcons';
import { createTableOptions } from './createTableOptions';

// Example data for Clients by City
const columns = ['#', 'City', 'State', 'Client Count', '% of Clients', 'Total Sales', 'Avg Order Value'];
// const totalClients = 260; // removed, now calculated from cityData below
const cityData = [
  { City: 'Dallas', State: 'TX', 'Client Count': 40, 'Total Sales': 900000 },
  { City: 'Houston', State: 'TX', 'Client Count': 35, 'Total Sales': 650000 },
  { City: 'Austin', State: 'TX', 'Client Count': 30, 'Total Sales': 540000 },
  { City: 'San Antonio', State: 'TX', 'Client Count': 25, 'Total Sales': 475000 },
  { City: 'Fort Worth', State: 'TX', 'Client Count': 20, 'Total Sales': 410000 },
  { City: 'Plano', State: 'TX', 'Client Count': 15, 'Total Sales': 320000 },
  { City: 'Irving', State: 'TX', 'Client Count': 10, 'Total Sales': 180000 },
  { City: 'Tulsa', State: 'OK', 'Client Count': 12, 'Total Sales': 220000 },
  { City: 'Oklahoma City', State: 'OK', 'Client Count': 10, 'Total Sales': 170000 },
  { City: 'Little Rock', State: 'AR', 'Client Count': 8, 'Total Sales': 130000 },
  { City: 'New Orleans', State: 'LA', 'Client Count': 12, 'Total Sales': 260000 },
  { City: 'Baton Rouge', State: 'LA', 'Client Count': 8, 'Total Sales': 120000 },
  { City: 'Albuquerque', State: 'NM', 'Client Count': 10, 'Total Sales': 210000 },
  { City: 'Santa Fe', State: 'NM', 'Client Count': 8, 'Total Sales': 95000 },
  { City: 'Other', State: 'Other', 'Client Count': 17, 'Total Sales': 355000 }
];
export { cityData };
const totalClients = cityData.reduce((sum, row) => sum + row['Client Count'], 0);
const data = cityData.map((row, idx) => {
  const avgOrderValue = Math.round(row['Total Sales'] / row['Client Count']);
  const percentClients = ((row['Client Count'] / totalClients) * 100).toFixed(2) + '%';
  return {
    '#': idx + 1,
    City: row.City,
    State: row.State,
    'Client Count': row['Client Count'],
    '% of Clients': percentClients,
    'Total Sales': row['Total Sales'],
    'Avg Order Value': avgOrderValue
  };
});

const ClientsByCityTable = () => {
  // ...existing code...
  const formatCurrency = v => `$${Number(v).toLocaleString()}`;
  const options = createTableOptions({
    data,
    columns,
    columnFormatters: {
      'Total Sales': formatCurrency,
      'Avg Order Value': formatCurrency,
    },
    fontSize: '0.95rem',
    hideFilterRow: true,
  });
  const [header, ...rows] = options.dataset.source;

  return (
    <div style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', top: '-35px', right: '-25px', zIndex: 10 }}>
        <ChartMenuIcons />
      </div>
      <div className="top-clients-table-wrapper">
        <table className="top-clients-table" style={{ minWidth: 900, tableLayout: 'fixed' }}>
          <thead>
            <tr>
              {header.map((col, idx) => (
                <th key={idx} style={{ width: '140px', maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rIdx) => (
              <tr key={rIdx}>
                {row.map((cell, cIdx) => (
                  <td key={cIdx}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ClientsByCityTable;
