"""
Script to train and save the ML models for Smartscape Predictor
"""
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import LabelEncoder
import joblib
import os

# Create models directory if it doesn't exist
os.makedirs("models", exist_ok=True)

# Generate synthetic training data
np.random.seed(42)
n_samples = 1000

# Generate random data that mimics real urban data
data = {
    'land_use': np.random.choice(['residential', 'commercial', 'industrial', 'mixed'], n_samples),
    'area_size': np.random.uniform(1, 100, n_samples),
    'green_cover': np.random.uniform(0, 50, n_samples),
    'built_up': np.random.uniform(20, 80, n_samples),
    'road_density': np.random.uniform(1, 20, n_samples),
    'public_transport_score': np.random.uniform(0, 10, n_samples),
    'total_population': np.random.uniform(1000, 100000, n_samples),
    'population_density': np.random.uniform(100, 5000, n_samples),
    'population_growth_rate': np.random.uniform(-2, 10, n_samples),
    'working_population_percentage': np.random.uniform(30, 70, n_samples),
    'migration_rate': np.random.uniform(-5, 15, n_samples),
    'total_vehicle_count': np.random.uniform(100, 50000, n_samples),
    'vehicles_per_1000': np.random.uniform(50, 500, n_samples),
    'avg_daily_traffic': np.random.uniform(1000, 100000, n_samples),
    'avg_travel_time': np.random.uniform(10, 120, n_samples),
    'industrial_density': np.random.uniform(0, 50, n_samples),
    'carbon_emission': np.random.uniform(10, 500, n_samples),
    'waste_generation': np.random.uniform(100, 10000, n_samples),
    'noise_level': np.random.uniform(40, 90, n_samples),
    'electricity_demand': np.random.uniform(100, 5000, n_samples),
    'water_demand': np.random.uniform(50, 3000, n_samples),
    'sewage_load': np.random.uniform(50, 2000, n_samples),
    'renewable_energy_percentage': np.random.uniform(0, 50, n_samples),
    'total_jobs': np.random.uniform(500, 50000, n_samples),
    'employment_rate': np.random.uniform(40, 95, n_samples),
    'avg_income': np.random.uniform(10000, 100000, n_samples),
    'commercial_activity_index': np.random.uniform(0, 100, n_samples),
}

df = pd.DataFrame(data)

# Encode land_use
le = LabelEncoder()
df['land_use'] = le.fit_transform(df['land_use'])

# Define target variables with realistic relationships to features
# Traffic Index: influenced by vehicle count, road density, population
traffic_target = (
    0.3 * (df['total_vehicle_count'] / df['total_vehicle_count'].max()) +
    0.3 * (df['road_density'] / df['road_density'].max()) +
    0.2 * (df['population_density'] / df['population_density'].max()) +
    0.2 * (df['avg_daily_traffic'] / df['avg_daily_traffic'].max())
) * 100

# Pollution Index: influenced by carbon emission, industrial density, traffic
pollution_target = (
    0.4 * (df['carbon_emission'] / df['carbon_emission'].max()) +
    0.3 * (df['industrial_density'] / df['industrial_density'].max()) +
    0.2 * (df['total_vehicle_count'] / df['total_vehicle_count'].max()) +
    0.1 * (df['waste_generation'] / df['waste_generation'].max())
) * 100

# Infrastructure Stress Index: influenced by built-up, electricity demand, sewage
infra_target = (
    0.3 * (df['built_up'] / df['built_up'].max()) +
    0.3 * (df['electricity_demand'] / df['electricity_demand'].max()) +
    0.2 * (df['sewage_load'] / df['sewage_load'].max()) +
    0.2 * (df['water_demand'] / df['water_demand'].max())
) * 100

# Features for all models
features = df.drop(columns=['land_use'])
features['land_use'] = df['land_use']

# Train Traffic Model
print("Training Traffic Model...")
traffic_model = RandomForestRegressor(n_estimators=100, random_state=42, n_jobs=-1)
traffic_model.fit(features, traffic_target)
joblib.dump(traffic_model, "models/traffic_model.pkl")
print("✓ Traffic model saved to models/traffic_model.pkl")

# Train Pollution Model
print("Training Pollution Model...")
pollution_model = RandomForestRegressor(n_estimators=100, random_state=42, n_jobs=-1)
pollution_model.fit(features, pollution_target)
joblib.dump(pollution_model, "models/pollution_model.pkl")
print("✓ Pollution model saved to models/pollution_model.pkl")

# Train Infrastructure Stress Model
print("Training Infrastructure Stress Model...")
infra_model = RandomForestRegressor(n_estimators=100, random_state=42, n_jobs=-1)
infra_model.fit(features, infra_target)
joblib.dump(infra_model, "models/infra_model.pkl")
print("✓ Infrastructure model saved to models/infra_model.pkl")

print("\n✅ All models trained and saved successfully!")
print(f"   - Training samples: {n_samples}")
print(f"   - Features: {features.shape[1]}")
