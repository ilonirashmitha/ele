import React, { useState } from 'react';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function Charts({ chartData, onPeriodChange }) {
  const [period, setPeriod] = useState('week');

  const handlePeriodChange = (newPeriod) => {
    setPeriod(newPeriod);
    onPeriodChange(newPeriod);
  };

  const volumeData = {
    labels: chartData.map(d => d.date),
    datasets: [
      {
        label: 'Water Volume (Liters)',
        data: chartData.map(d => d.volume),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const durationData = {
    labels: chartData.map(d => d.date),
    datasets: [
      {
        label: 'Duration (Minutes)',
        data: chartData.map(d => d.duration),
        backgroundColor: '#10b981',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Water Usage Trends</h2>
        <div className="flex space-x-2">
          <button
            onClick={() => handlePeriodChange('week')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              period === 'week'
                ? 'bg-green-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Last 7 Days
          </button>
          <button
            onClick={() => handlePeriodChange('month')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              period === 'month'
                ? 'bg-green-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Last 4 Weeks
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Water Volume Trend</h3>
          <div style={{ height: '300px' }}>
            {chartData.length > 0 ? (
              <Line data={volumeData} options={options} />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">
                No data available for the selected period
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Duration per Session</h3>
          <div style={{ height: '300px' }}>
            {chartData.length > 0 ? (
              <Bar data={durationData} options={options} />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">
                No data available for the selected period
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Summary Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600">Total Volume ({period === 'week' ? '7 days' : '4 weeks'})</p>
            <p className="text-2xl font-bold text-blue-600">
              {chartData.reduce((sum, d) => sum + d.volume, 0).toLocaleString()} L
            </p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-gray-600">Total Duration ({period === 'week' ? '7 days' : '4 weeks'})</p>
            <p className="text-2xl font-bold text-green-600">
              {chartData.reduce((sum, d) => sum + d.duration, 0).toFixed(1)} min
            </p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <p className="text-sm text-gray-600">Number of Sessions</p>
            <p className="text-2xl font-bold text-purple-600">
              {chartData.reduce((sum, d) => sum + d.count, 0)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Charts;
