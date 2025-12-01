import React from 'react';

const KPIValueWidget = ({ value, subValue = '', valueColor = '#6c63ff', subValueColor = '#888888ff', label }) => (
  <div style={{ background: '#fff', borderRadius: 8, boxShadow: '0 1px 4px rgba(0,0,0,0.04)', padding: '1rem 1.5rem', minWidth: 180, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', marginBottom: '1rem', position: 'relative' }}>
    {/* Top right icons */}
    <div style={{ position: 'absolute', top: 10, right: 12, display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
      {/* Filter icon (symmetrical funnel) */}
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 5 L16 5 L12 11 V16 Q12 17 10 17 Q8 17 8 16 V11 Z" stroke="#888" strokeWidth="1.5" fill="#fff" />
      </svg>
      {/* 3 dots menu */}
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="5" cy="10" r="1.5" fill="#888" />
        <circle cx="10" cy="10" r="1.5" fill="#888" />
        <circle cx="15" cy="10" r="1.5" fill="#888" />
      </svg>
    </div>
    {label && (
      <span style={{fontSize: '0.85rem', marginBottom: '0.5rem', color: '#888888ff' }}>{label}</span>
    )}
    <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: valueColor }}>{value}</span>
    <span style={{ fontSize: '0.75rem', color: subValueColor }}>{subValue}</span>
  </div>
);

export default KPIValueWidget;
