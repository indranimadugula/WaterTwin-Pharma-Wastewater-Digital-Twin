from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import joblib


# ==================================================
# 1. CREATE FASTAPI APPLICATION
# ==================================================

app = FastAPI(
    title="Pharmaceutical Wastewater Digital Twin API",
    description="API for COD prediction in the pharmaceutical wastewater Digital Twin",
    version="1.0"
    app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==================================================
# 2. LOAD TRAINED COD MODEL
# ==================================================

model = joblib.load("wastewater_cod_model.pkl")

print("COD prediction model loaded successfully!")


# ==================================================
# 3. DEFINE INPUT DATA
# ==================================================

class WastewaterData(BaseModel):

    average_outflow: float
    average_inflow: float
    energy_consumption: float
    ammonia: float
    bod: float
    total_nitrogen: float

    average_temperature: float
    maximum_temperature: float
    minimum_temperature: float

    atmospheric_pressure: float
    average_humidity: float
    total_rainfall: float
    average_visibility: float

    average_wind_speed: float
    maximum_wind_speed: float

    year: int
    month: int
    day: int


# ==================================================
# 4. HOME ROUTE
# ==================================================

@app.get("/")
def home():

    return {
        "project": "Pharmaceutical Wastewater Digital Twin",
        "message": "COD Prediction API is running",
        "model": "Tuned Random Forest",
        "target": "Chemical Oxygen Demand"
    }


# ==================================================
# 5. COD PREDICTION ROUTE
# ==================================================

@app.post("/predict-cod")
def predict_cod(data: WastewaterData):

    # Create dataframe using the EXACT feature names
    # and order used while training the model.

    input_data = pd.DataFrame(
        [[
            data.average_outflow,
            data.average_inflow,
            data.energy_consumption,
            data.ammonia,
            data.bod,
            data.total_nitrogen,

            data.average_temperature,
            data.maximum_temperature,
            data.minimum_temperature,

            data.atmospheric_pressure,
            data.average_humidity,
            data.total_rainfall,
            data.average_visibility,

            data.average_wind_speed,
            data.maximum_wind_speed,

            data.year,
            data.month,
            data.day
        ]],

        columns=[
            "Average Outflow",
            "Average Inflow",
            "Energy Consumption",
            "Ammonia",
            "Biological Oxygen Demand",
            "Total Nitrogen",

            "Average Temperature",
            "Maximum temperature",
            "Minimum temperature",

            "Atmospheric pressure",
            "Average humidity",
            "Total rainfall",
            "Average visibility",

            "Average wind speed",
            "Maximum wind speed",

            "Year",
            "Month",
            "Day"
        ]
    )


    # Predict COD
    prediction = model.predict(input_data)

    predicted_cod = float(prediction[0])


    # Return prediction
    return {
        "predicted_cod": round(predicted_cod, 2),
        "unit": "dataset COD unit",
        "model": "Tuned Random Forest"
    }