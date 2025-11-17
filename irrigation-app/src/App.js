import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Dashboard from './components/Dashboard';
import IrrigationForm from './components/IrrigationForm';
import LogsTable from './components/LogsTable';
import Charts from './components/Charts';
import Recommendations from './components/Recommendations';

const API_URL = 'http://localhost:5000/api';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [logs, setLogs] = useState([]);
  const [stats, setStats] = useState({ totalWaterUsed: 0, totalIrrigations: 0, avgDuration: 0 });
  const [chartData, setChartData] = useState([]);
  const [recommendations, setRecommendations] = useState(null);

  useEffect(() => {
    fetchLogs();
    fetchStats();
    fetchChartData('week');
  }, []);

  const fetchLogs = async () => {
    try {
      const response = await axios.get(`${API_URL}/irrigation-logs`);
      setLogs(response.data);
    } catch (error) {
      console.error('Error fetching logs:', error);
      setLogs([]);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/dashboard/stats`);
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchChartData = async (period) => {
    try {
      const response = await axios.get(`${API_URL}/dashboard/chart-data?period=${period}`);
      setChartData(response.data);
    } catch (error) {
      console.error('Error fetching chart data:', error);
      setChartData([]);
    }
  };

  const fetchRecommendations = async (cropType, condition, rainfall) => {
    try {
      const response = await axios.get(`${API_URL}/recommendations/generate`, {
        params: { cropType, condition, rainfall }
      });
      setRecommendations(response.data);
    } catch (error) {
      console.error('Error fetching recommendations:', error);
    }
  };

  const handleAddLog = async (logData) => {
    try {
      await axios.post(`${API_URL}/irrigation-logs`, logData);
      fetchLogs();
      fetchStats();
      fetchChartData('week');
    } catch (error) {
      console.error('Error adding log:', error);
      alert('Error adding irrigation log');
    }
  };

  const handleDeleteLog = async (id) => {
    try {
      await axios.delete(`${API_URL}/irrigation-logs/${id}`);
      fetchLogs();
      fetchStats();
      fetchChartData('week');
    } catch (error) {
      console.error('Error deleting log:', error);
    }
  };

  const handleEditLog = async (id, updatedData) => {
    try {
      await axios.put(`${API_URL}/irrigation-logs/${id}`, updatedData);
      fetchLogs();
      fetchStats();
      fetchChartData('week');
    } catch (error) {
      console.error('Error updating log:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-green-700">🌾 Irrigation Management System</h1>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex space-x-4 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'dashboard'
                ? 'text-green-700 border-b-2 border-green-700'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('add')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'add'
                ? 'text-green-700 border-b-2 border-green-700'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Add Irrigation
          </button>
          <button
            onClick={() => setActiveTab('logs')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'logs'
                ? 'text-green-700 border-b-2 border-green-700'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Logs
          </button>
          <button
            onClick={() => setActiveTab('charts')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'charts'
                ? 'text-green-700 border-b-2 border-green-700'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Charts
          </button>
          <button
            onClick={() => setActiveTab('recommendations')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'recommendations'
                ? 'text-green-700 border-b-2 border-green-700'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Recommendations
          </button>
        </div>

        {activeTab === 'dashboard' && <Dashboard stats={stats} />}
        {activeTab === 'add' && <IrrigationForm onSubmit={handleAddLog} />}
        {activeTab === 'logs' && (
          <LogsTable logs={logs} onDelete={handleDeleteLog} onEdit={handleEditLog} />
        )}
        {activeTab === 'charts' && (
          <Charts chartData={chartData} onPeriodChange={fetchChartData} />
        )}
        {activeTab === 'recommendations' && (
          <Recommendations
            recommendations={recommendations}
            onGenerate={fetchRecommendations}
          />
        )}
      </div>
    </div>
  );
}

export default App;
