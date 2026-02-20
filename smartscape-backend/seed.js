const mongoose = require('mongoose');
require('dotenv').config();

const Project = require('./models/Project');

const initialProjects = [
  {
    name: "Metro City Mall",
    type: "commercial",
    location: "Downtown District",
    area: 45000,
    status: "planning",
    startDate: "2025-06-01",
    completionDate: "2027-12-01",
    description: "A modern shopping complex with retail, dining, and entertainment facilities",
    coordinates: { lat: 40.7128, lng: -74.006 },
  },
  {
    name: "Green Valley Residential",
    type: "residential",
    location: "North Suburbs",
    area: 28000,
    status: "under_construction",
    startDate: "2024-01-15",
    completionDate: "2026-06-01",
    description: "Eco-friendly residential complex with 500 units and green spaces",
    coordinates: { lat: 40.7589, lng: -73.9851 },
  },
  {
    name: "Tech Park Innovation Hub",
    type: "commercial",
    location: "East Business Park",
    area: 62000,
    status: "planning",
    startDate: "2025-09-01",
    completionDate: "2028-03-01",
    description: "Technology and innovation center with office spaces and research facilities",
    coordinates: { lat: 40.7484, lng: -73.9857 },
  },
  {
    name: "Harbor Mixed-Use Development",
    type: "mixed_use",
    location: "Waterfront Area",
    area: 85000,
    status: "planning",
    startDate: "2025-03-01",
    completionDate: "2028-09-01",
    description: "Mixed-use development with residential, commercial, and marina facilities",
    coordinates: { lat: 40.6892, lng: -74.0445 },
  },
  {
    name: "Central Healthcare Campus",
    type: "institutional",
    location: "Medical District",
    area: 35000,
    status: "under_construction",
    startDate: "2024-06-01",
    completionDate: "2026-12-01",
    description: "Advanced medical facility with hospital, research, and training centers",
    coordinates: { lat: 40.7614, lng: -73.9776 },
  },
];

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/smartscape';

mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    
    // Clear existing projects
    await Project.deleteMany({});
    console.log('Cleared existing projects');
    
    // Insert initial projects
    const projects = await Project.insertMany(initialProjects);
    console.log(`Added ${projects.length} initial projects`);
    
    console.log('Seed completed successfully!');
    process.exit(0);
  })
  .catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });
