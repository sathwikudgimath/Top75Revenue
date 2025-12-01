import React, { useEffect, useRef } from 'react';
import ChartMenuIcons from './ChartMenuIcons';
import * as echarts from 'echarts';

const formatCurrency = (value) => {
  // ECharts passes an object for label/tooltip, so handle both number and object
  if (typeof value === 'object' && value !== null) {
    value = value.value !== undefined ? value.value : value;
  }
  return `$${Number(value).toLocaleString()}`;
};

const BrandsBarChart = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    const chart = echarts.init(chartRef.current);
    const options = {
      legend: { show: false },
      series: [
        {
          data: [
            950000,
            870000,
            650000,
            540000,
            480000,
            420000,
            350000,
            300000,
            250000,
            210000
          ],
          itemStyle: { color: '#774ED9' },
          label: {
            color: '#888888ff',
            fontSize: 12,
            formatter: (params) => formatCurrency(params),
            position: 'right',
            show: true
          },
          type: 'bar',
          barWidth: 18,
          barCategoryGap: '30%',
          encode: {
            x: 'Amount',
            y: 'Brand'
          }
        }
      ],
      tooltip: {
        formatter: (params) => formatCurrency(params),
        trigger: 'item'
      },
      xAxis: {
        axisLabel: {
          formatter: formatCurrency,
          color: '#888888ff'
        },
        axisLine: { show: false },
        name: 'Amount',
        nameTextStyle: { color: '#888888ff' },
        position: 'bottom',
        splitLine: {
          lineStyle: { color: '#eee' },
          show: true
        },
        type: 'value'
      },
      yAxis: {
        axisLabel: {
          rotate: 0,
          color: '#888888ff'
        },
        axisLine: {
          lineStyle: { color: '#999' }
        },
        data: [
          'Aurora',
          'Celestia',
          'Vanguard',
          'Solstice',
          'Regalia',
          'Imperium',
          'Luminex',
          'Opaline',
          'Eclipse',
          'Trinity'
        ],
        name: 'Brand',
        nameTextStyle: { color: '#888888ff' },
        nameGap: 25,
        nameLocation: 'middle',
        splitLine: { show: false },
        type: 'category'
      }
    };
    chart.setOption(options);
    return () => {
      chart.dispose();
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: 350 }}>
      <ChartMenuIcons />
      <div ref={chartRef} style={{ width: '100%', height: '100%' }} />
    </div>
  );
};

export default BrandsBarChart;
