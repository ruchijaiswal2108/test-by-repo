// Sample urban development projects data - India focused including Nagpur
export const projects = [
  {
    id: 1,
    name: "Nagpur Metro Mall",
    type: "commercial",
    location: "Nagpur - Sitabuldi",
    area: 45000,
    status: "planning",
    startDate: "2025-06-01",
    completionDate: "2027-12-01",
    description: "A modern shopping complex with retail, dining, and entertainment facilities in the heart of Nagpur",
    coordinates: { lat: 21.1458, lng: 79.0882 },
  },
  {
    id: 2,
    name: "Green Valley Residential",
    type: "residential",
    location: "Nagpur - Hingna",
    area: 28000,
    status: "under_construction",
    startDate: "2024-01-15",
    completionDate: "2026-06-01",
    description: "Eco-friendly residential complex with 500 units and green spaces",
    coordinates: { lat: 21.0955, lng: 78.9629 },
  },
  {
    id: 3,
    name: "Pune Tech Park Hub",
    type: "commercial",
    location: "Pune - Hinjewadi",
    area: 62000,
    status: "planning",
    startDate: "2025-09-01",
    completionDate: "2028-03-01",
    description: "Technology and innovation center with office spaces and research facilities",
    coordinates: { lat: 18.5914, lng: 73.4807 },
  },
  {
    id: 4,
    name: "Mumbai Coastal Development",
    type: "mixed_use",
    location: "Mumbai - Bandra",
    area: 85000,
    status: "planning",
    startDate: "2025-03-01",
    completionDate: "2028-09-01",
    description: "Mixed-use development with residential, commercial, and marina facilities",
    coordinates: { lat: 19.0544, lng: 72.8402 },
  },
  {
    id: 5,
    name: "Nagpur Healthcare Campus",
    type: "institutional",
    location: "Nagpur - Medical Square",
    area: 35000,
    status: "under_construction",
    startDate: "2024-06-01",
    completionDate: "2026-12-01",
    description: "Advanced medical facility with hospital, research, and training centers",
    coordinates: { lat: 21.1285, lng: 79.0508 },
  },
  {
    id: 6,
    name: "Delhi Smart City Project",
    type: "infrastructure",
    location: "New Delhi - Connaught Place",
    area: 55000,
    status: "planning",
    startDate: "2025-04-01",
    completionDate: "2028-04-01",
    description: "Smart city infrastructure development with IoT integration",
    coordinates: { lat: 28.6315, lng: 77.2167 },
  },
  {
    id: 7,
    name: "Bangalore IT Corridor",
    type: "commercial",
    location: "Bangalore - Whitefield",
    area: 78000,
    status: "under_construction",
    startDate: "2024-03-01",
    completionDate: "2027-03-01",
    description: "IT hub with world-class office spaces and amenities",
    coordinates: { lat: 12.9698, lng: 77.7499 },
  },
  {
    id: 8,
    name: "Nagpur Railway Station Redevelopment",
    type: "infrastructure",
    location: "Nagpur - Railway Station",
    area: 42000,
    status: "planning",
    startDate: "2025-08-01",
    completionDate: "2028-08-01",
    description: "Modern railway station with smart transport facilities",
    coordinates: { lat: 21.1497, lng: 79.0806 },
  },
  {
    id: 9,
    name: "Indore Textile Park",
    type: "industrial",
    location: "Indore - Pithampur",
    area: 95000,
    status: "planning",
    startDate: "2025-05-01",
    completionDate: "2029-05-01",
    description: "Large-scale textile manufacturing and processing hub",
    coordinates: { lat: 22.7196, lng: 75.8577 },
  },
  {
    id: 10,
    name: "Nagpur SEZ IT Park",
    type: "commercial",
    location: "Nagpur - MIDC",
    area: 58000,
    status: "completed",
    startDate: "2022-01-01",
    completionDate: "2024-06-01",
    description: "Special Economic Zone for IT and software development companies",
    coordinates: { lat: 21.0972, lng: 79.0281 },
  },
];

// Generate forecast data based on project parameters - returns array of yearly forecasts
export const generateForecast = (project) => {
  const baseTraffic = project.type === 'commercial' ? 15000 : project.type === 'residential' ? 5000 : project.type === 'industrial' ? 8000 : 10000;
  const basePopulation = project.type === 'residential' ? 2000 : project.type === 'mixed_use' ? 1500 : 500;
  const basePollution = project.type === 'commercial' ? 45 : project.type === 'residential' ? 25 : project.type === 'industrial' ? 65 : 35;
  const baseJobs = project.type === 'commercial' ? 2000 : project.type === 'residential' ? 200 : project.type === 'industrial' ? 1500 : 1200;
  
  const years = [2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032];
  
  return years.map((year, index) => {
    const growthFactor = 1 + (index * 0.15);
    const stabilizationFactor = index > 4 ? 0.95 : 1;
    
    return {
      year,
      traffic: {
        daily: Math.round(baseTraffic * growthFactor * stabilizationFactor),
        peak: Math.round(baseTraffic * 1.4 * growthFactor * stabilizationFactor),
        publicTransit: Math.round(baseTraffic * 0.25 * growthFactor),
        parkingDemand: Math.round(project.area * 0.02 * stabilizationFactor),
      },
      population: {
        residential: Math.round(basePopulation * growthFactor * stabilizationFactor),
        workforce: Math.round(baseJobs * 0.8 * growthFactor * stabilizationFactor),
        visitors: Math.round(baseTraffic * 0.3 * growthFactor * stabilizationFactor),
        density: Math.round((basePopulation * stabilizationFactor) / (project.area / 1000) * 10),
      },
      environment: {
        airQuality: Math.round(85 - index * 3 + Math.random() * 5),
        noiseLevel: Math.round(55 + index * 2 - Math.random() * 5),
        carbonEmissions: Math.round(basePollution * 10 * stabilizationFactor),
        waterQuality: Math.round(90 - index * 2 + Math.random() * 5),
        greenSpace: Math.round(15 + index * 2),
      },
      economic: {
        jobs: Math.round(baseJobs * growthFactor * stabilizationFactor),
        gdpContribution: Math.round(baseJobs * 50000 * growthFactor),
        propertyValue: Math.round(100 + index * 8 * stabilizationFactor),
        businessRevenue: Math.round(baseTraffic * 100 * growthFactor),
        taxRevenue: Math.round(baseJobs * 50000 * 0.08 * growthFactor),
      },
      infrastructure: {
        waterUsage: Math.round(basePopulation * 150 * growthFactor),
        energyDemand: Math.round(project.area * 0.5 * growthFactor),
        wasteManagement: Math.round(basePopulation * 2 * growthFactor),
        transportation: Math.round(baseTraffic / 1000 * growthFactor),
        healthcare: Math.round(basePopulation * 0.05 * growthFactor),
      },
      sustainability: {
        environmental: Math.round(85 - basePollution + index * 3),
        social: Math.round(70 + basePopulation / 50 + index * 2),
        economic: Math.round(60 + baseJobs / 30 + index * 3),
        infrastructure: Math.round(75 - index + Math.random() * 5),
        overall: Math.round(70 + index * 2),
      },
    };
  });
};

// Sustainability scoring based on project type
export const calculateSustainabilityScore = (project, forecast) => {
  if (!forecast || forecast.length === 0) {
    return { environmental: 0, social: 0, economic: 0, infrastructure: 0, overall: 0 };
  }
  
  const latestForecast = forecast[forecast.length - 1];
  
  const scores = {
    environmental: Math.min(100, Math.max(0, 85 - latestForecast.environment.carbonEmissions / 10 + latestForecast.environment.greenSpace)),
    social: Math.min(100, Math.max(0, 70 + latestForecast.population.residential / 50)),
    economic: Math.min(100, Math.max(0, 60 + latestForecast.economic.jobs / 30 + latestForecast.economic.propertyValue / 20)),
    infrastructure: Math.min(100, Math.max(0, 75 - latestForecast.traffic.daily / 500 + latestForecast.environment.airQuality / 2)),
  };
  
  scores.overall = Math.round(
    (scores.environmental * 0.3 + scores.social * 0.25 + scores.economic * 0.25 + scores.infrastructure * 0.2)
  );
  
  return scores;
};

// Indian cities for project locations
export const indianCities = [
  { name: "Nagpur", state: "Maharashtra", lat: 21.1458, lng: 79.0882 },
  { name: "Mumbai", state: "Maharashtra", lat: 19.0760, lng: 72.8777 },
  { name: "Pune", state: "Maharashtra", lat: 18.5204, lng: 73.8567 },
  { name: "Delhi", state: "Delhi", lat: 28.7041, lng: 77.1025 },
  { name: "Bangalore", state: "Karnataka", lat: 12.9716, lng: 77.5946 },
  { name: "Chennai", state: "Tamil Nadu", lat: 13.0827, lng: 80.2707 },
  { name: "Kolkata", state: "West Bengal", lat: 22.5726, lng: 88.3639 },
  { name: "Hyderabad", state: "Telangana", lat: 17.3850, lng: 78.4867 },
  { name: "Indore", state: "Madhya Pradesh", lat: 22.7196, lng: 75.8577 },
  { name: "Ahmedabad", state: "Gujarat", lat: 23.0225, lng: 72.5714 },
];

// Project type options
export const projectTypes = [
  { value: 'commercial', label: 'Commercial', icon: '🏢' },
  { value: 'residential', label: 'Residential', icon: '🏠' },
  { value: 'mixed_use', label: 'Mixed Use', icon: '🏙️' },
  { value: 'industrial', label: 'Industrial', icon: '🏭' },
  { value: 'institutional', label: 'Institutional', icon: '🏥' },
  { value: 'infrastructure', label: 'Infrastructure', icon: '🛣️' },
];

// Status options
export const statusOptions = [
  { value: 'planning', label: 'Planning', color: 'bg-blue-100 text-blue-800' },
  { value: 'under_construction', label: 'Under Construction', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'completed', label: 'Completed', color: 'bg-green-100 text-green-800' },
  { value: 'on_hold', label: 'On Hold', color: 'bg-red-100 text-red-800' },
];

// Impact categories for charts
export const impactCategories = [
  { key: 'traffic', label: 'Traffic Flow', unit: 'vehicles/day', color: '#f59e0b' },
  { key: 'population', label: 'Population', unit: 'residents', color: '#8b5cf6' },
  { key: 'pollution', label: 'Pollution Index', unit: 'AQI', color: '#ef4444' },
  { key: 'jobs', label: 'Job Creation', unit: 'jobs', color: '#10b981' },
  { key: 'airQuality', label: 'Air Quality', unit: 'index', color: '#06b6d4' },
  { key: 'noiseLevel', label: 'Noise Level', unit: 'dB', color: '#f97316' },
  { key: 'waterUsage', label: 'Water Usage', unit: 'gallons/day', color: '#3b82f6' },
  { key: 'energyDemand', label: 'Energy Demand', unit: 'kW', color: '#eab308' },
  { key: 'greenSpace', label: 'Green Space', unit: '%', color: '#22c55e' },
  { key: 'propertyValue', label: 'Property Value', unit: 'index', color: '#ec4899' },
];
