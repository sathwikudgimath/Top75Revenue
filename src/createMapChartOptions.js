// Utility for creating ECharts map chart options for US state heatmap
export function createMapChartOptions({ data, nameColumn, valueColumn, mapType, showValues, showLegend, colorScheme, currency, zoom, center }) {
  return {
    tooltip: {
      trigger: 'item',
      formatter: function(params) {
        const value = currency ? `$${params.value.toLocaleString()}` : params.value;
        return `${params.name}: ${value}`;
      }
    },
    visualMap: {
      min: Math.min(...data.map(d => d[valueColumn])),
      max: Math.max(...data.map(d => d[valueColumn])),
      left: 'right',
      top: 'center',
      text: ['High','Low'],
      calculable: true,
      inRange: {
        color: [colorScheme || '#6c63ff', '#e0e7ff']
      }
    },
    series: [
      {
        name: mapType,
        type: 'map',
        map: mapType,
        roam: true,
        zoom: zoom || 1.0,
        center: center || undefined,
        label: {
          show: true,
          formatter: function(params) {
            return params.value !== undefined ? params.value : '';
          },
          fontSize: 16,
          color: '#333',
        },
        data: data.map(d => ({ name: d[nameColumn], value: d[valueColumn] }))
      }
    ]
  };
}
