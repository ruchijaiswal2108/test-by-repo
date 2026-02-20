import React from 'react';
import { generateForecast, calculateSustainabilityScore } from '../data/mockData';
import { formatNumber } from '../utils/forecastEngine';

const Dashboard = ({ onSelectProject, selectedProject, projects: propProjects, onNewProject }) => {
  // Use prop projects or fall back to empty array
  const projects = propProjects || [];
  // Calculate overall statistics
  const totalProjects = projects.length;
  const planningCount = projects.filter(p => p.status === 'planning').length;
  const constructionCount = projects.filter(p => p.status === 'under_construction').length;
  
  // Calculate aggregate forecast
  const aggregateStats = projects.reduce((acc, project) => {
    const forecast = generateForecast(project);
    const final = forecast[forecast.length - 1];
    return {
      totalTraffic: acc.totalTraffic + (final.traffic?.daily || 0),
      totalPopulation: acc.totalPopulation + (final.population?.residential || 0) + (final.population?.workforce || 0),
      totalJobs: acc.totalJobs + (final.economic?.jobs || 0),
      avgSustainability: acc.avgSustainability + calculateSustainabilityScore(project, forecast).overall,
    };
  }, { totalTraffic: 0, totalPopulation: 0, totalJobs: 0, avgSustainability: 0 });

  const avgSustainability = Math.round(aggregateStats.avgSustainability / totalProjects);

  const statsCards = [
    {
      title: 'Total Projects',
      value: totalProjects,
      icon: '🏗️',
      change: '+2 this month',
      color: 'bg-blue-500',
    },
    {
      title: 'Active Construction',
      value: constructionCount,
      icon: '🚧',
      change: 'In progress',
      color: 'bg-yellow-500',
    },
    {
      title: 'Planning Phase',
      value: planningCount,
      icon: '📋',
      change: 'Pending approval',
      color: 'bg-purple-500',
    },
    {
      title: 'Avg. Sustainability',
      value: avgSustainability + '%',
      icon: '🌿',
      change: 'Above target',
      color: 'bg-emerald-500',
    },
  ];

  const impactMetrics = [
    { label: 'Projected Traffic', value: formatNumber(aggregateStats.totalTraffic), unit: 'vehicles/day', trend: 'up' },
    { label: 'Population Impact', value: formatNumber(aggregateStats.totalPopulation), unit: 'residents', trend: 'up' },
    { label: 'Job Creation', value: formatNumber(aggregateStats.totalJobs), unit: 'jobs', trend: 'up' },
    { label: 'Air Quality Index', value: '78', unit: 'AQI', trend: 'down' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Urban Development Dashboard</h2>
          <p className="text-gray-500">Real-time overview of all development projects</p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          <span>Last updated: Just now</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.title}</p>
                <p className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</p>
                <p className="text-xs text-gray-400 mt-1">{stat.change}</p>
              </div>
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center text-2xl`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Impact Metrics */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Aggregate Impact Metrics (2032 Forecast)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {impactMetrics.map((metric, index) => (
            <div key={index} className="bg-slate-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{metric.label}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  metric.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {metric.trend === 'up' ? '↑' : '↓'}
                </span>
              </div>
              <p className="text-xl font-bold text-slate-800 mt-2">{metric.value}</p>
              <p className="text-xs text-gray-400">{metric.unit}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Projects List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-800">Development Projects</h3>
          <button className="text-sm text-emerald-600 hover:text-emerald-700 font-medium">
            View All →
          </button>
        </div>
        <div className="space-y-3">
          {projects.map((project) => {
            const forecast = generateForecast(project);
            const sustainability = calculateSustainabilityScore(project, forecast);
            const isSelected = selectedProject?.id === project.id;
            
            return (
              <div
                key={project.id}
                onClick={() => onSelectProject(project)}
                className={`p-4 rounded-lg border cursor-pointer transition-all ${
                  isSelected 
                    ? 'border-emerald-500 bg-emerald-50' 
                    : 'border-gray-100 hover:border-emerald-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center text-2xl">
                      {project.type === 'commercial' ? '🏢' : 
                       project.type === 'residential' ? '🏠' : 
                       project.type === 'mixed_use' ? '🏙️' : 
                       project.type === 'institutional' ? '🏥' : '🏗️'}
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800">{project.name}</h4>
                      <p className="text-sm text-gray-500">{project.location} • {project.area.toLocaleString()} sq ft</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-6">
                    <div className="text-right">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        project.status === 'planning' ? 'bg-blue-100 text-blue-700' :
                        project.status === 'under_construction' ? 'bg-yellow-100 text-yellow-700' :
                        project.status === 'completed' ? 'bg-green-100 text-green-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {project.status === 'under_construction' ? 'In Progress' : 
                         project.status.charAt(0).toUpperCase() + project.status.slice(1).replace('_', ' ')}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-slate-800">Sustainability</p>
                      <div className="flex items-center space-x-1 mt-1">
                        <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${
                              sustainability.overall >= 70 ? 'bg-green-500' :
                              sustainability.overall >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${sustainability.overall}%` }}
                          ></div>
                        </div>
                        <span className="text-xs text-gray-500">{sustainability.overall}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
