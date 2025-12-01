import React from 'react';
import KPIValueWidget from './KPIValueWidget';

const kpiData = [
  {
    value: '15',
    subValue: 'Clients in top 75% by revenue',
    valueColor: '#000000',
    subValueColor: '#888',
    label: 'High-Value Clients (Top 75% Revenue)'
  },
  {
    value: '90',
    subValue: 'Days since last sale',
    valueColor: '#000000',
    subValueColor: '#888',
    label: 'Avg Recency (days)'
  },
  {
    value: '82',
    subValue: 'Recency, Frequency & Monetary score',
    valueColor: '#000000',
    subValueColor: '#888',
    label: 'Avg RFM'
  },
  {
    value: '6',
    subValue: 'Avg orders per client per year',
    valueColor: '#000000',
    subValueColor: '#888',
    label: 'Avg Purchases/Year'
  },
  {
    value: '$13,500',
    subValue: 'Average $ per order across filtered clients',
    valueColor: '#000000',
    subValueColor: '#888',
    label: 'Avg Order Value'
  }
];


const KPICharts = () => (
  <div style={{ marginBottom: '2rem' }}>
    <div style={{ display: 'flex', gap: '2rem', marginBottom: '1.5rem' }}>
      {kpiData.slice(0, 4).map((kpi) => (
        <div key={kpi.label} style={{ flex: '1 1 180px', minWidth: 180 }}>
          <KPIValueWidget value={kpi.value} subValue={kpi.subValue} valueColor={kpi.valueColor} subValueColor={kpi.subValueColor} label={kpi.label} />
        </div>
      ))}
    </div>
    <div style={{ display: 'flex' }}>
      <div style={{ flex: 1 }}>
        <KPIValueWidget value={kpiData[4].value} subValue={kpiData[4].subValue} valueColor={kpiData[4].valueColor} subValueColor={kpiData[4].subValueColor} label={kpiData[4].label} />
      </div>
    </div>
  </div>
);

export default KPICharts;
