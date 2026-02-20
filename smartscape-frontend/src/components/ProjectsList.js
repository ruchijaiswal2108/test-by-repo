import React from 'react';
import { generateForecast, calculateSustainabilityScore } from '../data/mockData';

const ProjectsList = ({ onSelectProject, selectedProject, projects, onNewProject, onEditProject, onDeleteProject }) => {
  const getTypeIcon = (type) => {
    const icons = {
      commercial: '🏢',
      residential: '🏠',
      mixed_use: '🏙️',
      institutional: '🏥',
      infrastructure: '🛣️',
      industrial: '🏭',
    };
    return icons[type] || '🏗️';
  };

  const getStatusBadge = (status) => {
    const badges = {
      planning: { label: 'Planning', bg: 'bg-blue-100', text: 'text-blue-700' },
      under_construction: { label: 'In Progress', bg: 'bg-yellow-100', text: 'text-yellow-700' },
      completed: { label: 'Completed', bg: 'bg-green-100', text: 'text-green-700' },
      on_hold: { label: 'On Hold', bg: 'bg-red-100', text: 'text-red-700' },
    };
    const badge = badges[status] || badges.planning;
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${badge.bg} ${badge.text}`}>
        {badge.label}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Total Projects</p>
              <p className="text-3xl font-bold mt-1">{projects.length}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center text-2xl">
              📋
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-100 text-sm">Completed</p>
              <p className="text-3xl font-bold mt-1">
                {projects.filter(p => p.status === 'completed').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center text-2xl">
              ✅
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-100 text-sm">In Progress</p>
              <p className="text-3xl font-bold mt-1">
                {projects.filter(p => p.status === 'under_construction').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center text-2xl">
              🔨
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Planning</p>
              <p className="text-3xl font-bold mt-1">
                {projects.filter(p => p.status === 'planning').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center text-2xl">
              📝
            </div>
          </div>
        </div>
      </div>

      {/* Projects Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-800">All Projects</h3>
          <button 
            onClick={onNewProject}
            className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors flex items-center space-x-2"
          >
            <span>➕</span>
            <span>Add Project</span>
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Project</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Area</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sustainability</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {projects.map((project) => {
                const forecast = generateForecast(project);
                const sustainability = calculateSustainabilityScore(project, forecast);
                const isSelected = selectedProject?.id === project.id || selectedProject?._id === project._id;
                
                return (
                  <tr 
                    key={project._id || project.id}
                    onClick={() => onSelectProject(project)}
                    className={`hover:bg-gray-50 cursor-pointer transition-colors ${isSelected ? 'bg-emerald-50' : ''}`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-xl">
                          {getTypeIcon(project.type)}
                        </div>
                        <div>
                          <p className="font-medium text-slate-800">{project.name}</p>
                          <p className="text-sm text-gray-500">{project.description?.substring(0, 50)}...</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-600 capitalize">{project.type?.replace('_', ' ')}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-600">{project.location}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-600">{project.area?.toLocaleString()} sq ft</span>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(project.status)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${
                              sustainability.overall >= 70 ? 'bg-green-500' :
                              sustainability.overall >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${sustainability.overall}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-600">{sustainability.overall}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => onEditProject(project)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => onDeleteProject(project)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        {projects.length === 0 && (
          <div className="p-12 text-center">
            <div className="text-4xl mb-4">📭</div>
            <p className="text-gray-500">No projects found</p>
            <button 
              onClick={onNewProject}
              className="mt-4 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
            >
              Create First Project
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectsList;
