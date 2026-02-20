// AI-Powered Urban Development Forecasting Engine
// Simulates machine learning predictions for urban planning impact

// Advanced forecasting algorithm with multiple factors
export const runAdvancedForecast = (project, years = 8) => {
  const baseMetrics = calculateBaseMetrics(project);
  const regionalFactors = getRegionalAdjustmentFactors(project.location);
  
  const forecasts = [];
  const startYear = new Date().getFullYear();
  
  for (let i = 0; i < years; i++) {
    const year = startYear + i;
    const phaseFactor = getPhaseFactor(i, years);
    const seasonalVariation = getSeasonalVariation(i);
    
    const forecast = {
      year,
      quarter: getQuarter(i),
      
      // Traffic Analysis
      traffic: {
        daily: calculateTraffic(baseMetrics, regionalFactors, i, phaseFactor),
        peak: calculatePeakTraffic(baseMetrics, regionalFactors, i, phaseFactor),
        publicTransit: calculatePublicTransitUsage(baseMetrics, i, phaseFactor),
        parkingDemand: calculateParkingDemand(baseMetrics, i, phaseFactor),
      },
      
      // Population Impact
      population: {
        residential: calculateResidentialPopulation(baseMetrics, i, phaseFactor),
        workforce: calculateWorkforcePopulation(baseMetrics, i, phaseFactor),
        visitors: calculateVisitorPopulation(baseMetrics, i, phaseFactor),
        density: calculatePopulationDensity(baseMetrics, i, phaseFactor),
      },
      
      // Environmental Impact
      environment: {
        airQuality: calculateAirQuality(baseMetrics, regionalFactors, i, phaseFactor),
        noiseLevel: calculateNoiseLevel(baseMetrics, i, phaseFactor),
        carbonEmissions: calculateCarbonEmissions(baseMetrics, i, phaseFactor),
        waterQuality: calculateWaterQuality(baseMetrics, i, phaseFactor),
        greenSpace: calculateGreenSpace(baseMetrics, i, phaseFactor),
      },
      
      // Economic Impact
      economic: {
        jobs: calculateJobs(baseMetrics, i, phaseFactor),
        gdpContribution: calculateGDPContribution(baseMetrics, i, phaseFactor),
        propertyValue: calculatePropertyValue(baseMetrics, i, phaseFactor),
        businessRevenue: calculateBusinessRevenue(baseMetrics, i, phaseFactor),
        taxRevenue: calculateTaxRevenue(baseMetrics, i, phaseFactor),
      },
      
      // Infrastructure Load
      infrastructure: {
        waterUsage: calculateWaterUsage(baseMetrics, i, phaseFactor),
        energyDemand: calculateEnergyDemand(baseMetrics, i, phaseFactor),
        wasteManagement: calculateWasteManagement(baseMetrics, i, phaseFactor),
        transportation: calculateTransportationLoad(baseMetrics, i, phaseFactor),
        healthcare: calculateHealthcareDemand(baseMetrics, i, phaseFactor),
      },
      
      // Sustainability Scores
      sustainability: calculateSustainabilityMetrics(baseMetrics, regionalFactors, i, phaseFactor),
      
      // Confidence intervals
      confidence: calculateConfidence(i, project.status),
    };
    
    forecasts.push(forecast);
  }
  
  return {
    project,
    forecasts,
    summary: generateSummary(forecasts),
    recommendations: generateRecommendations(forecasts, project),
    riskAssessment: assessRisks(forecasts, project),
  };
};

// Calculate base metrics from project parameters
const calculateBaseMetrics = (project) => {
  const typeMultipliers = {
    commercial: { traffic: 1.5, population: 0.3, pollution: 0.8, jobs: 2.0 },
    residential: { traffic: 0.4, population: 1.5, pollution: 0.3, jobs: 0.3 },
    mixed_use: { traffic: 1.2, population: 1.0, pollution: 0.5, jobs: 1.2 },
    industrial: { traffic: 1.3, population: 0.2, pollution: 1.2, jobs: 1.5 },
    institutional: { traffic: 0.8, population: 0.5, pollution: 0.4, jobs: 0.8 },
    infrastructure: { traffic: 1.0, population: 0.3, pollution: 0.6, jobs: 0.5 },
  };
  
  const multipliers = typeMultipliers[project.type] || typeMultipliers.commercial;
  
  return {
    area: project.area || 10000,
    baseTraffic: 5000 * multipliers.traffic,
    basePopulation: 500 * multipliers.population,
    basePollution: 30 * multipliers.pollution,
    baseJobs: 200 * multipliers.jobs,
  };
};

// Get regional adjustment factors
const getRegionalAdjustmentFactors = (location) => {
  const regionMultipliers = {
    'Downtown District': { traffic: 1.3, pollution: 1.1, property: 1.5 },
    'North Suburbs': { traffic: 0.8, pollution: 0.7, property: 1.1 },
    'East Business Park': { traffic: 1.2, pollution: 0.9, property: 1.3 },
    'Waterfront Area': { traffic: 1.0, pollution: 0.8, property: 1.4 },
    'Medical District': { traffic: 0.9, pollution: 0.6, property: 1.2 },
    'default': { traffic: 1.0, pollution: 1.0, property: 1.0 },
  };
  
  return regionMultipliers[location] || regionMultipliers.default;
};

// Calculate growth phase factor
const getPhaseFactor = (yearIndex, totalYears) => {
  if (yearIndex < 2) return 0.3 + yearIndex * 0.25; // Construction phase
  if (yearIndex < 4) return 0.8 + (yearIndex - 2) * 0.1; // Initial operations
  return Math.min(1.0, 1.0 - (yearIndex - 4) * 0.02); // Stabilization
};

// Get seasonal variation
const getSeasonalVariation = (index) => {
  return 1 + Math.sin((index % 4) * Math.PI / 2) * 0.1;
};

// Get quarter for seasonal data
const getQuarter = (index) => {
  return (index % 4) + 1;
};

// Individual metric calculations
const calculateTraffic = (base, regional, index, phase) => {
  const growth = 1 + index * 0.12;
  return Math.round(base.baseTraffic * growth * regional.traffic * phase * (1 + Math.random() * 0.1));
};

const calculatePeakTraffic = (base, regional, index, phase) => {
  return Math.round(calculateTraffic(base, regional, index, phase) * 1.4);
};

const calculatePublicTransitUsage = (base, index, phase) => {
  return Math.round(calculateTraffic(base, {traffic: 1}, index, phase) * 0.25 * (1 + index * 0.05));
};

const calculateParkingDemand = (base, index, phase) => {
  return Math.round(base.area * 0.02 * phase * (1 - index * 0.02));
};

const calculateResidentialPopulation = (base, index, phase) => {
  return Math.round(base.basePopulation * phase * (1 + index * 0.15));
};

const calculateWorkforcePopulation = (base, index, phase) => {
  return Math.round(base.baseJobs * 0.8 * phase * (1 + index * 0.08));
};

const calculateVisitorPopulation = (base, index, phase) => {
  return Math.round(base.baseTraffic * 0.3 * phase * (1 + Math.sin(index) * 0.2));
};

const calculatePopulationDensity = (base, index, phase) => {
  return Math.round((base.basePopulation * phase) / (base.area / 1000) * 10);
};

const calculateAirQuality = (base, regional, index, phase) => {
  const baseQuality = 85;
  const pollutionImpact = base.basePollution * (1 - phase) * 0.5;
  const greenSpaceBenefit = index * 2;
  return Math.round(Math.max(50, Math.min(100, baseQuality - pollutionImpact + greenSpaceBenefit)));
};

const calculateNoiseLevel = (base, index, phase) => {
  return Math.round(55 + base.baseTraffic * 0.001 * phase + index * 1.5 + Math.random() * 5);
};

const calculateCarbonEmissions = (base, index, phase) => {
  return Math.round(base.basePollution * 10 * phase * (1 - index * 0.03));
};

const calculateWaterQuality = (base, index, phase) => {
  return Math.round(90 - index * 2 + Math.random() * 5);
};

const calculateGreenSpace = (base, index, phase) => {
  return Math.round(10 + index * 3 + Math.random() * 3);
};

const calculateJobs = (base, index, phase) => {
  return Math.round(base.baseJobs * phase * (1 + index * 0.1));
};

const calculateGDPContribution = (base, index, phase) => {
  return Math.round(base.baseJobs * 50000 * phase * (1 + index * 0.08));
};

const calculatePropertyValue = (base, index, phase) => {
  return Math.round(100 + index * 12 * phase);
};

const calculateBusinessRevenue = (base, index, phase) => {
  return Math.round(base.baseTraffic * 100 * phase * (1 + index * 0.1));
};

const calculateTaxRevenue = (base, index, phase) => {
  return Math.round(calculateGDPContribution(base, index, phase) * 0.08);
};

const calculateWaterUsage = (base, index, phase) => {
  return Math.round(base.basePopulation * 150 * phase * (1 + index * 0.05));
};

const calculateEnergyDemand = (base, index, phase) => {
  return Math.round(base.area * 0.5 * phase * (1 + index * 0.08));
};

const calculateWasteManagement = (base, index, phase) => {
  return Math.round(base.basePopulation * 2 * phase * (1 + index * 0.03));
};

const calculateTransportationLoad = (base, index, phase) => {
  return Math.round(calculateTraffic(base, {traffic: 1}, index, phase) / 1000);
};

const calculateHealthcareDemand = (base, index, phase) => {
  return Math.round(base.basePopulation * 0.05 * phase * (1 + index * 0.02));
};

const calculateSustainabilityMetrics = (base, regional, index, phase) => {
  const envScore = 100 - (base.basePollution * (1 - phase) * 2) + (index * 3);
  const socialScore = 70 + base.basePopulation * 0.01 + index * 2;
  const economicScore = 60 + base.baseJobs * 0.05 + index * 3;
  const infraScore = 75 - index * 1 + Math.random() * 5;
  
  return {
    environmental: Math.round(Math.max(0, Math.min(100, envScore))),
    social: Math.round(Math.max(0, Math.min(100, socialScore))),
    economic: Math.round(Math.max(0, Math.min(100, economicScore))),
    infrastructure: Math.round(Math.max(0, Math.min(100, infraScore))),
    overall: Math.round((envScore * 0.3 + socialScore * 0.25 + economicScore * 0.25 + infraScore * 0.2)),
  };
};

const calculateConfidence = (index, status) => {
  const baseConfidence = status === 'completed' ? 95 : status === 'under_construction' ? 85 : 70;
  return Math.max(50, baseConfidence - index * 5 + Math.random() * 10);
};

// Generate summary statistics
const generateSummary = (forecasts) => {
  const final = forecasts[forecasts.length - 1];
  const initial = forecasts[0];
  
  return {
    totalJobsCreated: final.economic.jobs - initial.economic.jobs,
    populationIncrease: final.population.residential - initial.population.residential,
    trafficChange: final.traffic.daily - initial.traffic.daily,
    airQualityChange: final.environment.airQuality - initial.environment.airQuality,
    sustainabilityScore: final.sustainability.overall,
    confidence: final.confidence,
    peakYear: forecasts.reduce((max, f) => f.traffic.daily > max.traffic.daily ? f : max, forecasts[0]).year,
  };
};

// Generate recommendations
const generateRecommendations = (forecasts, project) => {
  const recommendations = [];
  const final = forecasts[forecasts.length - 1];
  
  if (final.traffic.daily > 20000) {
    recommendations.push({
      type: 'infrastructure',
      priority: 'high',
      text: 'Consider expanding public transit connections to handle projected traffic increase',
    });
  }
  
  if (final.environment.airQuality < 70) {
    recommendations.push({
      type: 'environment',
      priority: 'high',
      text: 'Implement green buffer zones and air quality monitoring systems',
    });
  }
  
  if (final.infrastructure.waterUsage > 500000) {
    recommendations.push({
      type: 'infrastructure',
      priority: 'medium',
      text: 'Invest in water recycling and rainwater harvesting systems',
    });
  }
  
  if (final.sustainability.overall < 70) {
    recommendations.push({
      type: 'sustainability',
      priority: 'medium',
      text: 'Incorporate more sustainable building practices and renewable energy',
    });
  }
  
  if (final.population.density > 500) {
    recommendations.push({
      type: 'social',
      priority: 'low',
      text: 'Plan for additional community services and green spaces',
    });
  }
  
  recommendations.push({
    type: 'monitoring',
    priority: 'low',
    text: 'Establish ongoing monitoring system for all impact metrics',
  });
  
  return recommendations;
};

// Risk assessment
const assessRisks = (forecasts, project) => {
  const risks = [];
  const final = forecasts[forecasts.length - 1];
  
  if (final.traffic.daily > 25000) {
    risks.push({ category: 'Traffic', level: 'high', description: 'Severe traffic congestion expected' });
  }
  
  if (final.environment.noiseLevel > 70) {
    risks.push({ category: 'Noise', level: 'medium', description: 'Noise pollution may exceed acceptable levels' });
  }
  
  if (final.sustainability.overall < 60) {
    risks.push({ category: 'Sustainability', level: 'high', description: 'Low sustainability score may face regulatory challenges' });
  }
  
  if (final.infrastructure.energyDemand > 50000) {
    risks.push({ category: 'Infrastructure', level: 'medium', description: 'High energy demand may require grid upgrades' });
  }
  
  return risks;
};

// Format large numbers
export const formatNumber = (num) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
};

// Get trend direction
export const getTrend = (data) => {
  if (data.length < 2) return 'stable';
  const first = data[0];
  const last = data[data.length - 1];
  const change = ((last - first) / first) * 100;
  
  if (change > 10) return 'increasing';
  if (change < -10) return 'decreasing';
  return 'stable';
};

// Compare scenarios
export const compareScenarios = (scenarios) => {
  return scenarios.map((scenario, index) => ({
    name: `Scenario ${index + 1}`,
    ...scenario.summary,
  }));
};
