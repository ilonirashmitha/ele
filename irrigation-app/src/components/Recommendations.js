import React, { useState } from 'react';

function Recommendations({ recommendations, onGenerate }) {
  const [formData, setFormData] = useState({
    cropType: 'Rice',
    condition: 'dry',
    rainfall: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate(formData.cropType, formData.condition, formData.rainfall);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Irrigation Recommendations</h2>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Generate Recommendation</h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Crop Type
              </label>
              <select
                value={formData.cropType}
                onChange={(e) => setFormData({ ...formData, cropType: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="Rice">Rice</option>
                <option value="Maize">Maize</option>
                <option value="Wheat">Wheat</option>
                <option value="Cotton">Cotton</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Soil Condition
              </label>
              <select
                value={formData.condition}
                onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="dry">Dry</option>
                <option value="moist">Moist</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Recent Rainfall (mm)
              </label>
              <input
                type="number"
                value={formData.rainfall}
                onChange={(e) => setFormData({ ...formData, rainfall: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="e.g., 25"
                min="0"
              />
            </div>
          </div>

          <button
            type="submit"
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Generate Recommendation
          </button>
        </form>
      </div>

      {recommendations && (
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg shadow-md p-6 border-l-4 border-green-500">
          <div className="flex items-start space-x-4">
            <div className="bg-green-100 rounded-full p-3">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Recommendation for {recommendations.cropType}</h3>
              <p className="text-gray-700 mb-4">{recommendations.message}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <p className="text-sm text-gray-600">Frequency per Week</p>
                  <p className="text-2xl font-bold text-green-600">{recommendations.frequencyPerWeek}x</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <p className="text-sm text-gray-600">Volume per Hectare</p>
                  <p className="text-2xl font-bold text-blue-600">{recommendations.volumePerHa.toLocaleString()} L</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <p className="text-sm text-gray-600">Soil Condition</p>
                  <p className="text-2xl font-bold text-purple-600 capitalize">{recommendations.condition}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Predefined Irrigation Rules</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Crop</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Condition</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Frequency/Week</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Volume/Ha</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Rice</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Dry</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">4 times/week</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">20,000 L</td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Rice</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Moist</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">2 times/week</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">15,000 L</td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Maize</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Dry</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">2 times/week</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">15,000 L</td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Maize</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Moist</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">1 time/week</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">10,000 L</td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Wheat</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Dry</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">3 times/week</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">18,000 L</td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Cotton</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Dry</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">3 times/week</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">17,000 L</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm text-blue-700">
              <strong>Weather Integration:</strong> If recent rainfall exceeds 50mm, the system suggests skipping irrigation to conserve water.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Recommendations;
