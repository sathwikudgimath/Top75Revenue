import React, { useRef, useEffect } from 'react';
import ChartMenuIcons from './ChartMenuIcons';
import * as echarts from 'echarts';

// Example data for Top 15 Clients by Client Score
const clientScoreData = [
  { name: 'Olivia Bennett', score: 100 },
  { name: 'Liam Carter', score: 99 },
  { name: 'Sophia Turner', score: 98 },
  { name: 'Noah Brooks', score: 97 },
  { name: 'Ava Mitchell', score: 97 },
  { name: 'Mason Reed', score: 96 },
  { name: 'Isabella Hayes', score: 95 },
  { name: 'Elijah Foster', score: 94 },
  { name: 'Mia Sullivan', score: 94 },
  { name: 'Lucas Perry', score: 93 },
  { name: 'Charlotte Price', score: 92 },
  { name: 'James Morgan', score: 91 },
  { name: 'Amelia Ross', score: 91 },
  { name: 'Benjamin Cooper', score: 90 },
  { name: 'Harper Bailey', score: 90 }
];

const TopClientsScoreBarChart = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    const chart = echarts.init(chartRef.current);
    chart.setOption({
      grid: { left: 120, right: 40, top: 40, bottom: 40 },
      tooltip: { trigger: 'axis' },
        xAxis: {
          type: 'value',
          axisLabel: { fontSize: 12, color: '#888888ff' },
          splitLine: { lineStyle: { color: '#f0f0f0' } },
          name: 'Client Score',
          nameLocation: 'middle',
          nameGap: 30,
          nameTextStyle: { color: '#888888ff' }
        },
      yAxis: {
        type: 'category',
        data: clientScoreData.map(item => item.name),
        axisLabel: { fontSize: 12, color: '#888888ff' },
        axisTick: { alignWithLabel: true },
        axisLine: { lineStyle: { color: '#767070ff' } },
        name: 'Client',
        nameLocation: 'middle',
        nameGap: 60,
        nameTextStyle: { color: '#888888ff' }
      },
      series: [{
        type: 'bar',
        data: clientScoreData.map(item => item.score),
        itemStyle: {
          color: '#774ED9'
        },
        barWidth: 16,
        barCategoryGap: '30%',
        label: {
          show: true,
          position: 'right',
          fontSize: 12,
          color: '#888888ff',
          formatter: (params) => params.value
        }
      }]
    });
    return () => chart.dispose();
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: 420 }}>
      <ChartMenuIcons />
      <div ref={chartRef} style={{ width: '100%', height: '100%' }} />
    </div>
  );
};

export default TopClientsScoreBarChart;
