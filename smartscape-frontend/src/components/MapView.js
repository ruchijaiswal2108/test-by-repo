import React from 'react';
import { generateForecast } from '../data/mockData';

const MapView = ({ onSelectProject, selectedProject, projects }) => {
  const projectList = projects || [];
  
  // Use projectList consistently
  const displayProjects = projectList;

  const projectIcons = {
    commercial: '🏢',
    residential: '🏠',
    mixed_use: '🏙️',
    institutional: '🏥',
    infrastructure: '🛣️',
    industrial: '🏭',
  };

  const statusColors = {
    planning: 'bg-blue-500',
    under_construction: 'bg-yellow-500',
    completed: 'bg-green-500',
    on_hold: 'bg-red-500',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Map View</h2>
          <p className="text-gray-500">Geographic distribution of development projects</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
            <span className="text-sm text-gray-500">Planning</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
            <span className="text-sm text-gray-500">Construction</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            <span className="text-sm text-gray-500">Completed</span>
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Grid */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Project Locations</h3>
          
          {/* Grid Map */}
          <div className="relative bg-slate-100 rounded-lg p-4" style={{ height: '500px' }}>
            {/* Grid lines */}
            <div className="absolute inset-4 grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)', gridTemplateRows: 'repeat(2, 1fr)' }}>
              {Array(10).fill(null).map((_, i) => (
                <div key={i} className="border border-slate-200 bg-white/50 m-1 rounded flex items-center justify-center relative">
                  {displayProjects[i] && (
                    <button
                      onClick={() => onSelectProject(displayProjects[i])}
                      className={`w-16 h-16 rounded-lg flex flex-col items-center justify-center transition-all ${
                        selectedProject?.id === displayProjects[i].id
                          ? 'bg-emerald-100 ring-2 ring-emerald-500 scale-110'
                          : 'bg-white hover:bg-gray-50 shadow-sm'
                      }`}
                    >
                      <span className="text-2xl">{projectIcons[displayProjects[i].type]}</span>
                      <span className="text-xs font-medium mt-1 truncate w-full text-center px-1">
                        {displayProjects[i].name.split(' ')[0]}
                      </span>
                    </button>
                  )}
                </div>
              ))}
            </div>
            
            {/* Axis Labels */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-xs text-gray-400">
              West ← → East
            </div>
            <div className="absolute left-2 top-1/2 transform -translate-y-1/2 -rotate-90 text-xs text-gray-400">
              South ← → North
            </div>
          </div>
        </div>

        {/* Project List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">All Projects</h3>
          <div className="space-y-3 max-h-[450px] overflow-y-auto">
            {displayProjects.map((project) => {
              const forecast = generateForecast(project);
              const final = forecast[forecast.length - 1];
              const isSelected = selectedProject?.id === project.id;

              return (
                <button
                  key={project.id}
                  onClick={() => onSelectProject(project)}
                  className={`w-full p-4 rounded-lg border text-left transition-all ${
                    isSelected
                      ? 'border-emerald-500 bg-emerald-50'
                      : 'border-gray-100 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl">{projectIcons[project.type]}</span>
                      <span className={`w-2 h-2 rounded-full ${statusColors[project.status]}`}></span>
                    </div>
                    <span className="text-xs text-gray-500">
                      {project.status === 'under_construction' ? 'In Progress' : 
                       project.status.charAt(0).toUpperCase() + project.status.slice(1).replace('_', ' ')}
                    </span>
                  </div>
                  <h4 className="font-medium text-slate-800">{project.name}</h4>
                  <p className="text-sm text-gray-500">{project.location}</p>
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="text-gray-400">Traffic: {(final.traffic?.daily || 0).toLocaleString()}</span>
                    <span className="text-gray-400">Jobs: {(final.economic?.jobs || 0).toLocaleString()}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Project Details */}
      {selectedProject && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">
            Selected: {selectedProject.name}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-slate-50 rounded-lg p-4">
              <p className="text-sm text-gray-500">Type</p>
              <p className="font-medium text-slate-800 capitalize">{selectedProject.type.replace('_', ' ')}</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-4">
              <p className="text-sm text-gray-500">Area</p>
              <p className="font-medium text-slate-800">{selectedProject.area.toLocaleString()} sq ft</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-4">
              <p className="text-sm text-gray-500">Status</p>
              <p className="font-medium text-slate-800 capitalize">{selectedProject.status.replace('_', ' ')}</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-4">
              <p className="text-sm text-gray-500">Location</p>
              <p className="font-medium text-slate-800">{selectedProject.location}</p>
            </div>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Project Types</h3>
        <div className="flex flex-wrap gap-4">
          {Object.entries(projectIcons).map(([type, icon]) => (
            <div key={type} className="flex items-center space-x-2">
              <span className="text-2xl">{icon}</span>
              <span className="text-sm text-gray-600 capitalize">{type.replace('_', ' ')}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MapView;
