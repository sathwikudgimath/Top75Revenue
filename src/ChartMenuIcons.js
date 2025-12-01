import React from 'react';

const ChartMenuIcons = () => (
  <div style={{ position: 'absolute', top: 10, right: 12, display: 'flex', gap: '0.5rem', alignItems: 'center', zIndex: 2 }}>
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
);

export default ChartMenuIcons;
