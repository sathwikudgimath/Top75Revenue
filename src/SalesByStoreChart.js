import React, { useEffect, useRef } from 'react';
import ChartMenuIcons from './ChartMenuIcons';
import * as echarts from 'echarts';

const formatCurrency = (value) => {
  // ECharts passes an object for label/tooltip, so handle both number and object
  if (typeof value === 'object' && value !== null) {
    // For tooltip, value.value is the number
    value = value.value !== undefined ? value.value : value;
  }
  return `$${Number(value).toLocaleString()}`;
};

const SalesByStoreChart = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    const chart = echarts.init(chartRef.current);
    const options = {
      legend: { show: false },
      series: [
        {
          data: [1600000, 1400000, 1100000, 900000],
          itemStyle: { color: '#774ED9' },
            label: {
              color: '#888888ff',
              fontSize: 12,
              formatter: (params) => formatCurrency(params),
              position: 'top',
              show: true
            },
          type: 'bar'
        }
      ],
      tooltip: {
        formatter: (params) => formatCurrency(params),
        trigger: 'item'
      },
      xAxis: {
        axisLabel: {
          rotate: 0,
          color: '#888888ff'
        },
        axisLine: {
          lineStyle: { color: '#999' }
        },
        data: ['Houston', 'Dallas', 'Austin', 'San Antonio'],
        name: 'Store',
        nameTextStyle: { color: '#888888ff' },
        nameGap: 25,
        nameLocation: 'middle',
        splitLine: { show: false },
        type: 'category'
      },
      yAxis: {
        axisLabel: {
          formatter: formatCurrency,
          color: '#888888ff'
        },
        axisLine: { show: false },
        name: 'Amount',
        nameTextStyle: { color: '#888888ff' },
        position: 'left',
        splitLine: {
          lineStyle: { color: '#eee' },
          show: true
        }
      },
    };
    chart.setOption(options);
    return () => {
      chart.dispose();
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: 300 }}>
      <ChartMenuIcons />
      <div ref={chartRef} style={{ width: '100%', height: '100%' }} />
    </div>
  );
};

export default SalesByStoreChart;
