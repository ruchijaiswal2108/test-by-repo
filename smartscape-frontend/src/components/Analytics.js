import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area
} from 'recharts';
import { generateForecast } from '../data/mockData';
import { formatNumber } from '../utils/forecastEngine';

const Analytics = ({ projects }) => {
  const projectList = projects || [];

  const typeDistribution = [
    { name: 'Commercial', value: projects.filter(p => p.type === 'commercial').length, color: '#8b5cf6' },
    { name: 'Residential', value: projects.filter(p => p.type === 'residential').length, color: '#10b981' },
    { name: 'Mixed Use', value: projects.filter(p => p.type === 'mixed_use').length, color: '#f59e0b' },
    { name: 'Institutional', value: projects.filter(p => p.type === 'institutional').length, color: '#06b6d4' },
  ];

  const statusDistribution = [
    { name: 'Planning', value: projects.filter(p => p.status === 'planning').length, color: '#3b82f6' },
    { name: 'Under Construction', value: projects.filter(p => p.status === 'under_construction').length, color: '#f59e0b' },
    { name: 'Completed', value: projects.filter(p => p.status === 'completed').length, color: '#10b981' },
  ];

  // Calculate cumulative forecasts
  const yearlyData = [];
  const startYear = new Date().getFullYear();
  for (let i = 0; i < 8; i++) {
    const year = startYear + i;
    let totalTraffic = 0;
    let totalPopulation = 0;
    let totalJobs = 0;
    let totalAirQuality = 0;

    projects.forEach(project => {
      const forecast = generateForecast(project);
      const yearForecast = forecast.find(f => f.year === year);
      if (yearForecast) {
        totalTraffic += yearForecast.traffic.daily;
        totalPopulation += yearForecast.population.residential + yearForecast.population.workforce;
        totalJobs += yearForecast.economic.jobs;
        totalAirQuality += yearForecast.environment.airQuality;
      }
    });

    yearlyData.push({
      year,
      traffic: totalTraffic,
      population: totalPopulation,
      jobs: totalJobs,
      airQuality: Math.round(totalAirQuality / projects.length),
    });
  }

  const comparisonData = projects.map(project => {
    const forecast = generateForecast(project);
    return {
      name: project.name.length > 15 ? project.name.substring(0, 15) + '...' : project.name,
      traffic: forecast[forecast.length - 1].traffic.daily,
      jobs: forecast[forecast.length - 1].economic.jobs,
      sustainability: forecast[forecast.length - 1].sustainability.overall,
    };
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Analytics Dashboard</h2>
          <p className="text-gray-500">Comprehensive analysis of urban development projects</p>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">Time Range:</span>
          <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
            <option>2025-2032</option>
            <option>2025-2030</option>
            <option>2025-2028</option>
          </select>
        </div>
      </div>

      {/* Distribution Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Project Type Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Projects by Type</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={typeDistribution}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {typeDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Projects by Status</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {statusDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Yearly Trends */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Cumulative Impact Trends</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={yearlyData}>
              <defs>
                <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorJobs" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="year" stroke="#6b7280" />
              <YAxis yAxisId="left" stroke="#6b7280" />
              <YAxis yAxisId="right" orientation="right" stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                formatter={(value, name) => [formatNumber(value), name.charAt(0).toUpperCase() + name.slice(1)]}
              />
              <Legend />
              <Area yAxisId="left" type="monotone" dataKey="traffic" stroke="#f59e0b" fillOpacity={1} fill="url(#colorTraffic)" name="Traffic" />
              <Area yAxisId="right" type="monotone" dataKey="jobs" stroke="#10b981" fillOpacity={1} fill="url(#colorJobs)" name="Jobs" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Project Comparison */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Project Comparison (2032 Forecast)</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={comparisonData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" stroke="#6b7280" />
              <YAxis dataKey="name" type="category" width={120} stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                formatter={(value, name) => [formatNumber(value), name.charAt(0).toUpperCase() + name.slice(1)]}
              />
              <Legend />
              <Bar dataKey="traffic" fill="#f59e0b" name="Traffic" />
              <Bar dataKey="jobs" fill="#10b981" name="Jobs" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Air Quality Trend */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Average Air Quality Index Trend</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={yearlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="year" stroke="#6b7280" />
              <YAxis domain={[50, 100]} stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              />
              <Line 
                type="monotone" 
                dataKey="airQuality" 
                stroke="#06b6d4" 
                strokeWidth={3}
                dot={{ fill: '#06b6d4', strokeWidth: 2 }}
                name="Air Quality Index"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Statistics Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Project Statistics</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left font-medium text-gray-600">Project</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Type</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Area (sq ft)</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Traffic</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Jobs</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Sustainability</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project, index) => {
                const forecast = generateForecast(project);
                const final = forecast[forecast.length - 1];
                return (
                  <tr key={index} className="border-t border-gray-100">
                    <td className="px-4 py-3 font-medium">{project.name}</td>
                    <td className="px-4 py-3 capitalize">{project.type.replace('_', ' ')}</td>
                    <td className="px-4 py-3">{project.area.toLocaleString()}</td>
                    <td className="px-4 py-3">{formatNumber(final.traffic.daily)}</td>
                    <td className="px-4 py-3">{formatNumber(final.economic.jobs)}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded text-xs ${
                        final.sustainability.overall >= 70 ? 'bg-green-100 text-green-700' :
                        final.sustainability.overall >= 50 ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {final.sustainability.overall}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
