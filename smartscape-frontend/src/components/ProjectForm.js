import React, { useState } from 'react';
import { projectTypes, statusOptions, indianCities } from '../data/mockData';

const ProjectForm = ({ project, onSave, onCancel }) => {
  const [formData, setFormData] = useState(project || {
    name: '',
    type: 'commercial',
    location: '',
    area: 10000,
    status: 'planning',
    startDate: '',
    completionDate: '',
    description: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when field is edited
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Project name is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.startDate) newErrors.startDate = 'Start date is required';
    if (!formData.completionDate) newErrors.completionDate = 'Completion date is required';
    if (formData.area < 1000) newErrors.area = 'Area must be at least 1,000 sq ft';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Get coordinates based on selected city
      const city = indianCities.find(c => formData.location.includes(c.name));
      onSave({
        ...formData,
        area: parseInt(formData.area),
        id: project?.id || Date.now(),
        coordinates: project?.coordinates || (city ? { lat: city.lat, lng: city.lng } : { lat: 21.1458, lng: 79.0882 }),
      });
    }
  };

  // Indian cities for location selection
  const locations = indianCities.flatMap(city => [
    `${city.name} - Central`,
    `${city.name} - ${city.name === 'Nagpur' ? 'Hingna' : 'East'}`,
    `${city.name} - ${city.name === 'Nagpur' ? 'Sitabuldi' : 'West'}`,
    `${city.name} - ${city.name === 'Nagpur' ? 'MIDC' : 'North'}`,
    `${city.name} - ${city.name === 'Nagpur' ? 'Medical Square' : 'South'}`,
  ]);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-800">
          {project ? 'Edit Project' : 'New Development Project'}
        </h2>
        <button
          onClick={onCancel}
          className="text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Project Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Project Name *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none ${
              errors.name ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter project name"
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>

        {/* Project Type & Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Project Type
            </label>
            <div className="grid grid-cols-2 gap-2">
              {projectTypes.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, type: type.value }))}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    formData.type === type.value
                      ? 'border-emerald-500 bg-emerald-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <span className="text-lg">{type.icon}</span>
                  <span className="block text-sm font-medium">{type.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
            >
              {statusOptions.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Location *
          </label>
          <select
            name="location"
            value={formData.location}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none ${
              errors.location ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Select location</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
          {errors.location && <p className="text-red-500 text-sm mt-1">{errors.location}</p>}
        </div>

        {/* Area */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Area (sq ft) *
          </label>
          <input
            type="number"
            name="area"
            value={formData.area}
            onChange={handleChange}
            min="1000"
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none ${
              errors.area ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter area in square feet"
          />
          {errors.area && <p className="text-red-500 text-sm mt-1">{errors.area}</p>}
          <p className="text-xs text-gray-500 mt-1">
            {formData.area >= 10000 ? 'Large scale project' : 
             formData.area >= 5000 ? 'Medium scale project' : 'Small scale project'}
          </p>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Start Date *
            </label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none ${
                errors.startDate ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.startDate && <p className="text-red-500 text-sm mt-1">{errors.startDate}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Completion Date *
            </label>
            <input
              type="date"
              name="completionDate"
              value={formData.completionDate}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none ${
                errors.completionDate ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.completionDate && <p className="text-red-500 text-sm mt-1">{errors.completionDate}</p>}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none resize-none"
            placeholder="Describe the project objectives and key features..."
          />
        </div>

        {/* Project Preview */}
        <div className="bg-slate-50 rounded-lg p-4">
          <h4 className="font-medium text-slate-800 mb-3">Project Preview</h4>
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-slate-200 rounded-lg flex items-center justify-center text-3xl">
              {projectTypes.find(t => t.value === formData.type)?.icon || '🏗️'}
            </div>
            <div>
              <p className="font-medium text-slate-800">{formData.name || 'Project Name'}</p>
              <p className="text-sm text-gray-500">
                {formData.location || 'Location'} • {formData.area?.toLocaleString() || '0'} sq ft
              </p>
              <p className="text-sm text-gray-500 capitalize">
                {formData.status.replace('_', ' ')} • {formData.type}
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-3 pt-4 border-t">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
          >
            {project ? 'Update Project' : 'Create Project'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProjectForm;
