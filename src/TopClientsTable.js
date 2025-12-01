

import React, { useState } from 'react';
import ChartMenuIcons from './ChartMenuIcons';
import { createTableOptions } from './createTableOptions';

const columns = [
  '#', 'Client Id', 'Client', 'Client Score', 'Total Sales', '# Purchases', 'Avg Order Value', 'Purchases/year', 'Recency (days)', 'Recency, Frequency And Monetary', 'Customer Lifetime Value (12m)', '% Of Revenue', 'Cum. Rev %', 'Top 75% Flag', 'Brands', 'Classes', 'Sub Classes', 'Types', 'Stores', 'Zip', 'City', 'State'
];

// Generate 20 rows of mock data for ~$5M ARR
const totalARR = 5000000;
const clientSales = [
  600000, 550000, 500000, 450000, 400000, 350000, 300000, 250000, 200000, 180000,
  160000, 140000, 120000, 100000, 90000, 80000, 70000, 60000, 50000, 40000
];
const fakeClientNames = [
  'Olivia Bennett', 'Liam Carter', 'Sophia Turner', 'Noah Brooks', 'Ava Mitchell',
  'Mason Reed', 'Isabella Hayes', 'Elijah Foster', 'Mia Sullivan', 'Lucas Perry',
  'Charlotte Price', 'James Morgan', 'Amelia Ross', 'Benjamin Cooper', 'Harper Bailey',
  'Henry Adams', 'Ella Murphy', 'Jack Thompson', 'Grace Lee', 'Samuel Wright'
];

const fakeCities = ['Dallas', 'Houston', 'Austin', 'San Antonio', 'Plano', 'Fort Worth'];
const fakeStates = ['TX', 'TX', 'TX', 'TX', 'TX', 'TX'];
const fakeBrands = ['Aurora', 'Celestia', 'Vanguard', 'Solstice', 'Regalia'];
const fakeClasses = ['Jewelry', 'Watches', 'Accessories'];
const fakeSubClasses = ['Rings', 'Bracelets', 'Necklaces', 'Earrings'];
const fakeTypes = ['Retail', 'Wholesale'];
const fakeStores = ['Houston', 'Dallas', 'Austin', 'San Antonio'];

const data = Array.from({ length: 20 }, (_, i) => {
  const sales = clientSales[i];
  const purchases = Math.floor(sales / (10000 + (i * 500))) + 1;
  const avgOrderValue = Math.round(sales / purchases);
  return {
    'Client Id': `M-${Math.random().toString(36).substr(2, 10)}`,
    'Client': fakeClientNames[i],
    'Client Score': 100 - i,
    'Total Sales': sales,
    '# Purchases': purchases,
    'Avg Order Value': avgOrderValue,
    'Purchases/year': Math.max(1, Math.floor(purchases / 2)),
    'Recency (days)': Math.floor(30 + Math.random() * 180),
    'Recency, Frequency And Monetary': Math.floor(70 + Math.random() * 30),
    'Customer Lifetime Value (12m)': Math.round(sales * (1.1 + (i % 3) * 0.05)),
    '% Of Revenue': ((sales / totalARR) * 100).toFixed(2) + '%',
    'Cum. Rev %': (clientSales.slice(0, i + 1).reduce((a, b) => a + b, 0) / totalARR * 100).toFixed(2) + '%',
    'Top 75% Flag': i < 15 ? 'Yes' : 'No',
    'Brands': fakeBrands[i % fakeBrands.length],
    'Classes': fakeClasses[i % fakeClasses.length],
    'Sub Classes': fakeSubClasses[i % fakeSubClasses.length],
    'Types': fakeTypes[i % fakeTypes.length],
    'Stores': fakeStores[i % fakeStores.length],
    'Zip': `${75000 + (i * 10)}`,
    'City': fakeCities[i % fakeCities.length],
    'State': fakeStates[i % fakeStates.length]
  };
});


const TopClientsTable = () => {
  // Add row numbers to data
  const numberedData = data.map((row, idx) => ({ '#': idx + 1, ...row }));
  const formatCurrency = v => `$${Number(v).toLocaleString()}`;
  const formatPercent = v => v;
  const options = createTableOptions({
    data: numberedData,
    columns,
    columnFormatters: {
      'Total Sales': formatCurrency,
      'Avg Order Value': formatCurrency,
      'Customer Lifetime Value (12m)': formatCurrency,
      '% Of Revenue': formatPercent,
      'Cum. Rev %': formatPercent,
    },
    fontSize: '0.95rem',
    hideFilterRow: true,
  });
  const [header, ...rows] = options.dataset.source;

  // Pagination logic
  const [page, setPage] = useState(1);
  const rowsPerPage = 10;
  const totalPages = Math.ceil(rows.length / rowsPerPage);
  const paginatedRows = rows.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  return (
    <div style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', top: '-35px', right: '-25px', zIndex: 10 }}>
        <ChartMenuIcons />
      </div>
      <div className="top-clients-table-wrapper" style={{ overflowX: 'auto', paddingBottom: '1rem' }}>
        <table className="top-clients-table" style={{ minWidth: 1800, tableLayout: 'fixed' }}>
          <thead>
            <tr>
              {header.map((col, idx) => (
                <th key={idx} style={{ width: '110px', maxWidth: '110px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedRows.map((row, rIdx) => (
              <tr key={rIdx}>
                {row.map((cell, cIdx) => (
                  <td key={cIdx}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {/* Pagination controls */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginTop: '0.5rem' }}>
          <button onClick={() => setPage(page - 1)} disabled={page === 1}>Previous</button>
          <span>Page {page} of {totalPages}</span>
          <button onClick={() => setPage(page + 1)} disabled={page === totalPages}>Next</button>
        </div>
      </div>
    </div>
  );
};

export default TopClientsTable;
