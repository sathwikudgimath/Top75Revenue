
import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import usaJson from './usa.json';
import { createMapChartOptions } from './createMapChartOptions';

// Aggregate client counts by state from cityData
import { cityData } from './ClientsByCityTable';

// Helper to sum client counts by state
const stateCounts = {};
cityData.forEach(row => {
  const state = row.State;
  if (!stateCounts[state]) stateCounts[state] = 0;
  stateCounts[state] += row['Client Count'];
});

// List of US state codes (excluding those already in cityData)
const allStates = [
  'CA','NY','FL','IL','PA','OH','GA','NC','MI','NJ','VA','WA','AZ','MA','TN','IN','MO','MD','WI','CO','MN','SC','AL','LA','KY','OR','OK','CT','IA','MS','AR','KS','UT','NV','NM','NE','WV','ID','HI','NH','ME','RI','MT','DE','SD','ND','VT','DC'
];
const usedStates = Object.keys(stateCounts).filter(s => s !== 'Other');
const unusedStates = allStates.filter(s => !usedStates.includes(s));

// Randomly distribute remaining clients to other states
const randomStateData = unusedStates.map(state => ({
  name: state,
  value: Math.floor(Math.random() * 8) + 2 // 2-9 random clients
}));

const stateData = [
  ...Object.entries(stateCounts)
    .filter(([name]) => name !== 'Other')
    .map(([name, value]) => ({ name, value })),
  ...randomStateData
];

const ClientsByStateMap = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    // Register the US map GeoJSON with ECharts
    echarts.registerMap('USA', usaJson);
    const chart = echarts.init(chartRef.current);
    chart.setOption(
      createMapChartOptions({
        data: stateData,
        nameColumn: 'name',
        valueColumn: 'value',
        mapType: 'USA',
        showValues: false,
        showLegend: true,
        colorScheme: '#6c63ff',
        currency: false,
        zoom: 1.0,
        center: null,
      })
    );
    return () => chart.dispose();
  }, []);

  return (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '40px 0' }}>
      <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 2px 12px rgba(0,0,0,0.08)', padding: 32, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div ref={chartRef} style={{ width: 1200, height: 800, margin: '0 auto' }} />
      </div>
    </div>
  );
};

export default ClientsByStateMap;
