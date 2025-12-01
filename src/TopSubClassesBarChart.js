import React from 'react';
import ChartMenuIcons from './ChartMenuIcons';
import * as echarts from 'echarts';
import { useEffect, useRef } from 'react';

// Example data for Top Sub-Classes by Sales
const subClassData = [
  { name: 'Jewelry', value: 1800000 },
  { name: 'Watches', value: 1200000 },
  { name: 'Accessories', value: 650000 },
  { name: 'Silver', value: 400000 },
  { name: 'Giftware', value: 300000 },
  { name: 'Pens', value: 200000 },
  { name: 'Crystal', value: 150000 },
  { name: 'Frames', value: 100000 },
  { name: 'Clocks', value: 80000 },
  { name: 'Other', value: 120000 }
];

const formatCurrency = value => `$${Number(value).toLocaleString()}`;

const TopSubClassesBarChart = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    const chart = echarts.init(chartRef.current);
    chart.setOption({
      grid: { left: 60, right: 40, top: 40, bottom: 60 },
      tooltip: {
        trigger: 'axis',
        formatter: params => {
          // params is an array for axis trigger
          return params.map(p => `${p.name}: ${formatCurrency(p.value)}`).join('<br/>');
        }
      },
        xAxis: {
          type: 'category',
          data: subClassData.map(item => item.name),
          axisLabel: { fontSize: 12, color: '#888888ff', rotate: 30 },
          axisTick: { alignWithLabel: true },
          axisLine: { lineStyle: { color: '#e0e0e0' } },
          name: 'Sub-Class',
          nameLocation: 'middle',
          nameGap: 40,
          nameTextStyle: { color: '#888888ff' }
        },
      yAxis: {
        type: 'value',
        axisLabel: {
          fontSize: 12,
          color: '#888888ff',
          formatter: formatCurrency
        },
        splitLine: { lineStyle: { color: '#f0f0f0' } },
        name: 'Sales Amount',
        nameLocation: 'middle',
        nameGap: 50,
        nameTextStyle: { color: '#888888ff' }
      },
      series: [{
        type: 'bar',
        data: subClassData.map(item => item.value),
        itemStyle: {
          color: '#774ED9'
        },
        barWidth: 38,
          label: {
            show: true,
            position: 'top',
            fontSize: 12,
            color: '#888888ff',
            formatter: ({ value }) => formatCurrency(value)
          }
      }]
    });
    return () => chart.dispose();
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: 320 }}>
      <ChartMenuIcons />
      <div ref={chartRef} style={{ width: '100%', height: '100%' }} />
    </div>
  );
};

export default TopSubClassesBarChart;
