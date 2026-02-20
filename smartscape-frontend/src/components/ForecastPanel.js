import React, { useState } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';
import { runAdvancedForecast, formatNumber } from '../utils/forecastEngine';

const ForecastPanel = ({ project }) => {
  const [selectedMetric, setSelectedMetric] = useState('traffic');
  const [forecastYears, setForecastYears] = useState(8);
  
  // Run AI forecast
  const forecast = project ? runAdvancedForecast(project, forecastYears) : null;
  
  const metrics = [
    { id: 'traffic', label: 'Traffic', icon: '🚗', color: '#f59e0b' },
    { id: 'population', label: 'Population', icon: '👥', color: '#8b5cf6' },
    { id: 'pollution', label: 'Pollution', icon: '🏭', color: '#ef4444' },
    { id: 'jobs', label: 'Jobs', icon: '💼', color: '#10b981' },
    { id: 'airQuality', label: 'Air Quality', icon: '🌬️', color: '#06b6d4' },
    { id: 'energy', label: 'Energy', icon: '⚡', color: '#eab308' },
  ];

  const getChartData = () => {
    if (!forecast) return [];
    return forecast.forecasts.map(f => ({
      year: f.year,
      traffic: f.traffic.daily,
      population: f.population.residential + f.population.workforce + f.population.visitors,
      pollution: f.environment.carbonEmissions,
      jobs: f.economic.jobs,
      airQuality: f.environment.airQuality,
      energy: f.infrastructure.energyDemand,
    }));
  };

  const getMetricData = () => {
    if (!forecast) return [];
    const data = forecast.forecasts.map(f => ({ year: f.year }));
    
    switch (selectedMetric) {
      case 'traffic':
        return data.map((d, i) => ({ ...d, value: forecast.forecasts[i].traffic.daily }));
      case 'population':
        return data.map((d, i) => ({ 
          ...d, 
          value: forecast.forecasts[i].population.residential + 
                 forecast.forecasts[i].population.workforce + 
                 forecast.forecasts[i].population.visitors 
        }));
      case 'pollution':
        return data.map((d, i) => ({ ...d, value: forecast.forecasts[i].environment.carbonEmissions }));
      case 'jobs':
        return data.map((d, i) => ({ ...d, value: forecast.forecasts[i].economic.jobs }));
      case 'airQuality':
        return data.map((d, i) => ({ ...d, value: forecast.forecasts[i].environment.airQuality }));
      case 'energy':
        return data.map((d, i) => ({ ...d, value: forecast.forecasts[i].infrastructure.energyDemand }));
      default:
        return [];
    }
  };

  const getSustainabilityData = () => {
    if (!forecast) return [];
    return [
      { name: 'Environmental', value: forecast.forecasts[forecast.forecasts.length - 1].sustainability.environmental, color: '#10b981' },
      { name: 'Social', value: forecast.forecasts[forecast.forecasts.length - 1].sustainability.social, color: '#8b5cf6' },
      { name: 'Economic', value: forecast.forecasts[forecast.forecasts.length - 1].sustainability.economic, color: '#f59e0b' },
      { name: 'Infrastructure', value: forecast.forecasts[forecast.forecasts.length - 1].sustainability.infrastructure, color: '#06b6d4' },
    ];
  };

  if (!project) {
    return (
      <div className="flex items-center justify-center h-96 bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="text-center">
          <div className="text-6xl mb-4">🤖</div>
          <h3 className="text-xl font-semibold text-slate-800">AI Forecast Engine</h3>
          <p className="text-gray-500 mt-2">Select a project to generate forecasts</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2 text-emerald-200 text-sm mb-2">
              <span>🤖</span>
              <span>AI-Powered Long-Term Impact Forecast</span>
            </div>
            <h2 className="text-2xl font-bold">{project.name}</h2>
            <p className="text-emerald-100">{project.location} • {project.type.replace('_', ' ').toUpperCase()}</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold">{Math.round(forecast.forecasts[forecast.forecasts.length - 1].confidence)}%</div>
            <div className="text-sm text-emerald-200">AI Confidence</div>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-500 text-sm">Traffic Impact</span>
            <span className="text-2xl">🚗</span>
          </div>
          <p className="text-2xl font-bold text-slate-800">
            {formatNumber(forecast.summary.trafficChange)}
          </p>
          <p className="text-xs text-gray-400 mt-1">vehicles/day by 2032</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-500 text-sm">Population Growth</span>
            <span className="text-2xl">👥</span>
          </div>
          <p className="text-2xl font-bold text-slate-800">
            {formatNumber(forecast.summary.populationIncrease)}
          </p>
          <p className="text-xs text-gray-400 mt-1">new residents</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-500 text-sm">Job Creation</span>
            <span className="text-2xl">💼</span>
          </div>
          <p className="text-2xl font-bold text-slate-800">
            {formatNumber(forecast.summary.totalJobsCreated)}
          </p>
          <p className="text-xs text-gray-400 mt-1">new jobs</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-500 text-sm">Air Quality Change</span>
            <span className="text-2xl">🌬️</span>
          </div>
          <p className={`text-2xl font-bold ${forecast.summary.airQualityChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {forecast.summary.airQualityChange >= 0 ? '+' : ''}{forecast.summary.airQualityChange}
          </p>
          <p className="text-xs text-gray-400 mt-1">AQI index points</p>
        </div>
      </div>

      {/* Metric Selection */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-800">Impact Metrics Over Time</h3>
          <select 
            value={forecastYears}
            onChange={(e) => setForecastYears(Number(e.target.value))}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
          >
            <option value={5}>5 Years</option>
            <option value={8}>8 Years</option>
            <option value={10}>10 Years</option>
            <option value={15}>15 Years</option>
          </select>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {metrics.map((metric) => (
            <button
              key={metric.id}
              onClick={() => setSelectedMetric(metric.id)}
              className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-all ${
                selectedMetric === metric.id
                  ? 'bg-emerald-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <span>{metric.icon}</span>
              <span>{metric.label}</span>
            </button>
          ))}
        </div>

        {/* Main Chart */}
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={getMetricData()}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="year" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                formatter={(value) => [formatNumber(value), selectedMetric.charAt(0).toUpperCase() + selectedMetric.slice(1)]}
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#10b981" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorValue)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Multi-Metric Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Comprehensive Impact Analysis</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={getChartData()}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="year" stroke="#6b7280" />
              <YAxis yAxisId="left" stroke="#6b7280" />
              <YAxis yAxisId="right" orientation="right" stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                formatter={(value, name) => [formatNumber(value), name.charAt(0).toUpperCase() + name.slice(1)]}
              />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="traffic" stroke="#f59e0b" strokeWidth={2} dot={false} name="Traffic" />
              <Line yAxisId="left" type="monotone" dataKey="population" stroke="#8b5cf6" strokeWidth={2} dot={false} name="Population" />
              <Line yAxisId="right" type="monotone" dataKey="jobs" stroke="#10b981" strokeWidth={2} dot={false} name="Jobs" />
              <Line yAxisId="right" type="monotone" dataKey="airQuality" stroke="#06b6d4" strokeWidth={2} dot={false} name="Air Quality" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sustainability & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sustainability Scores */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Sustainability Scores (2032)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={getSustainabilityData()}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {getSustainabilityData().map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">🤖 AI Recommendations</h3>
          <div className="space-y-3">
            {forecast.recommendations.map((rec, index) => (
              <div 
                key={index}
                className={`p-4 rounded-lg border-l-4 ${
                  rec.priority === 'high' ? 'border-red-500 bg-red-50' :
                  rec.priority === 'medium' ? 'border-yellow-500 bg-yellow-50' :
                  'border-blue-500 bg-blue-50'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-xs font-medium uppercase ${
                    rec.priority === 'high' ? 'text-red-600' :
                    rec.priority === 'medium' ? 'text-yellow-600' :
                    'text-blue-600'
                  }`}>{rec.priority} Priority</span>
                  <span className="text-xs text-gray-500 capitalize">{rec.type}</span>
                </div>
                <p className="text-sm text-slate-700">{rec.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Risk Assessment */}
      {forecast.riskAssessment.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">⚠️ Risk Assessment</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {forecast.riskAssessment.map((risk, index) => (
              <div 
                key={index}
                className={`p-4 rounded-lg border ${
                  risk.level === 'high' ? 'border-red-200 bg-red-50' :
                  risk.level === 'medium' ? 'border-yellow-200 bg-yellow-50' :
                  'border-gray-200 bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-2 mb-2">
                  <span className={`w-3 h-3 rounded-full ${
                    risk.level === 'high' ? 'bg-red-500' :
                    risk.level === 'medium' ? 'bg-yellow-500' :
                    'bg-gray-500'
                  }`}></span>
                  <span className="font-medium text-slate-800">{risk.category}</span>
                </div>
                <p className="text-sm text-gray-600">{risk.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Detailed Data Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Detailed Yearly Forecast</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left font-medium text-gray-600">Year</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Traffic</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Population</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Jobs</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Air Quality</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Energy (kW)</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Confidence</th>
              </tr>
            </thead>
            <tbody>
              {forecast.forecasts.map((f, index) => (
                <tr key={index} className="border-t border-gray-100">
                  <td className="px-4 py-3 font-medium">{f.year}</td>
                  <td className="px-4 py-3">{formatNumber(f.traffic.daily)}</td>
                  <td className="px-4 py-3">{formatNumber(f.population.residential + f.population.workforce + f.population.visitors)}</td>
                  <td className="px-4 py-3">{formatNumber(f.economic.jobs)}</td>
                  <td className="px-4 py-3">{f.environment.airQuality} AQI</td>
                  <td className="px-4 py-3">{formatNumber(f.infrastructure.energyDemand)}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs ${
                      f.confidence >= 80 ? 'bg-green-100 text-green-700' :
                      f.confidence >= 60 ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {Math.round(f.confidence)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ForecastPanel;
