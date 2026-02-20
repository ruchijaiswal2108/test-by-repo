from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import pandas as pd
from utils import calculate_sustainability, generate_recommendations

app = FastAPI(title="Smartscape Predictor API")

# -------------------------
# Load Models
# -------------------------
traffic_model = joblib.load("models/traffic_model.pkl")
pollution_model = joblib.load("models/pollution_model.pkl")
infra_model = joblib.load("models/infra_model.pkl")


# -------------------------
# Input Schema
# -------------------------
class UrbanInput(BaseModel):
    land_use: str
    area_size: float
    green_cover: float
    built_up: float
    road_density: float
    public_transport_score: float
    total_population: float
    population_density: float
    population_growth_rate: float
    working_population_percentage: float
    migration_rate: float
    total_vehicle_count: float
    vehicles_per_1000: float
    avg_daily_traffic: float
    avg_travel_time: float
    industrial_density: float
    carbon_emission: float
    waste_generation: float
    noise_level: float
    electricity_demand: float
    water_demand: float
    sewage_load: float
    renewable_energy_percentage: float
    total_jobs: float
    employment_rate: float
    avg_income: float
    commercial_activity_index: float


# -------------------------
# Root Endpoint
# -------------------------
@app.get("/")
def home():
    return {"message": "Smartscape Predictor Backend Running 🚀"}


# -------------------------
# Prediction Endpoint
# -------------------------
@app.post("/predict")
def predict(data: UrbanInput):

    input_df = pd.DataFrame([data.dict()])

    traffic = traffic_model.predict(input_df)[0]
    pollution = pollution_model.predict(input_df)[0]
    infra = infra_model.predict(input_df)[0]

    sustainability = calculate_sustainability(traffic, pollution, infra)

    suggestions = generate_recommendations(traffic, pollution, infra)

    return {
        "traffic_index": round(float(traffic), 2),
        "pollution_index": round(float(pollution), 2),
        "infra_stress_index": round(float(infra), 2),
        "sustainability_score": round(float(sustainability), 2),
        "recommendations": suggestions
    }
    
    from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import pandas as pd
from utils import calculate_sustainability, generate_recommendations

app = FastAPI(title="Smartscape Predictor API")

# -------------------------
# Load Models
# -------------------------
traffic_model = joblib.load("models/traffic_model.pkl")
pollution_model = joblib.load("models/pollution_model.pkl")
infra_model = joblib.load("models/infra_model.pkl")


# -------------------------
# Input Schema
# -------------------------
class UrbanInput(BaseModel):
    land_use: str
    area_size: float
    green_cover: float
    built_up: float
    road_density: float
    public_transport_score: float
    total_population: float
    population_density: float
    population_growth_rate: float
    working_population_percentage: float
    migration_rate: float
    total_vehicle_count: float
    vehicles_per_1000: float
    avg_daily_traffic: float
    avg_travel_time: float
    industrial_density: float
    carbon_emission: float
    waste_generation: float
    noise_level: float
    electricity_demand: float
    water_demand: float
    sewage_load: float
    renewable_energy_percentage: float
    total_jobs: float
    employment_rate: float
    avg_income: float
    commercial_activity_index: float


# -------------------------
# Root Endpoint
# -------------------------
@app.get("/")
def home():
    return {"message": "Smartscape Predictor Backend Running 🚀"}


# -------------------------
# Prediction Endpoint
# -------------------------
@app.post("/predict")
def predict(data: UrbanInput):

    input_df = pd.DataFrame([data.dict()])

    traffic = traffic_model.predict(input_df)[0]
    pollution = pollution_model.predict(input_df)[0]
    infra = infra_model.predict(input_df)[0]

    sustainability = calculate_sustainability(traffic, pollution, infra)

    suggestions = generate_recommendations(traffic, pollution, infra)

    return {
        "traffic_index": round(float(traffic), 2),
        "pollution_index": round(float(pollution), 2),
        "infra_stress_index": round(float(infra), 2),
        "sustainability_score": round(float(sustainability), 2),
        "recommendations": suggestions
    }