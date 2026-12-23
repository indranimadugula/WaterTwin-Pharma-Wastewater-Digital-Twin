# WaterTwin – Pharmaceutical Wastewater Digital Twin

### AI-Based Wastewater Quality Prediction and 3D Digital Twin Visualization

![Project Status](https://img.shields.io/badge/Status-In%20Progress-orange)
![Python](https://img.shields.io/badge/Python-3.x-blue)
![Machine Learning](https://img.shields.io/badge/Machine%20Learning-XGBoost-green)
![Backend](https://img.shields.io/badge/Backend-FastAPI-teal)
![Frontend](https://img.shields.io/badge/Frontend-React-61DAFB)

## Project Overview

**WaterTwin** is an AI-powered Pharmaceutical Wastewater Digital Twin project developed to support wastewater quality monitoring, prediction, and treatment planning.

The project combines Machine Learning, data processing, a FastAPI backend, a React frontend, and 3D visualization to represent a pharmaceutical wastewater treatment system.

The ultimate objective is to explore how intelligent prediction and digital twin technology can support the treatment of pharmaceutical wastewater and help produce cleaner water.

**Project Status:** In Progress – Machine learning integration, backend development, frontend dashboard, and 3D visualization are being developed and improved.

## Problem Statement

Pharmaceutical wastewater can contain pollutants that require careful monitoring and effective treatment before discharge or reuse.

Conventional monitoring approaches may not always provide predictive insights into changes in wastewater quality.

WaterTwin explores the use of Artificial Intelligence and Digital Twin technology to support wastewater quality prediction and treatment-related decision-making.

## Proposed Solution

WaterTwin combines the following components:

- Machine Learning models for wastewater quality prediction.
- Data preprocessing and analysis.
- FastAPI backend for serving model predictions.
- React-based dashboard for presenting information.
- Interactive 3D visualization of a pharmaceutical wastewater treatment system.

## Current Features

- COD (Chemical Oxygen Demand) prediction using an XGBoost model.
- Comparison of Random Forest, Gradient Boosting, and XGBoost algorithms.
- Preprocessed wastewater dataset for machine learning.
- FastAPI-based prediction API.
- React frontend dashboard.
- Interactive 3D wastewater treatment model using GLB format.
- What-if simulation and wastewater monitoring components.

Predictions are intended for academic demonstration and experimentation. They are not a substitute for laboratory testing or certified wastewater treatment measurements.

## Machine Learning – COD Prediction

WaterTwin uses an **XGBoost Regressor** to predict Chemical Oxygen Demand (COD) in pharmaceutical wastewater.

### Model Comparison

Three machine learning algorithms were evaluated using a chronological train-test split.

| Model | Test R² | MAE | RMSE |
|---|---:|---:|---:|
| Random Forest | 0.6607 | 58.79 | 76.58 |
| Gradient Boosting | 0.6682 | 58.68 | 75.73 |
| **XGBoost** | **0.6837** | **57.01** | **73.94** |

### Selected Model: XGBoost

XGBoost achieved the best test-set performance among the three evaluated models.

- **R² Score:** 0.6837
- **Mean Absolute Error (MAE):** 57.01
- **Root Mean Squared Error (RMSE):** 73.94

### Model Integration

- Algorithm: XGBoost Regressor
- Backend Framework: FastAPI
- Prediction Endpoint: `/predict-cod`
- Model File: `wastewater_cod_xgboost_experimental.pkl`
- Model Serialization: Joblib / Pickle

The XGBoost model is integrated with the WaterTwin frontend through the FastAPI backend.

*Note: These are experimental chronological test results. Further validation using an untouched test period is required.*

## Technology Stack

| Category | Technologies |
|---|---|
| Programming Languages | Python, JavaScript |
| Machine Learning | XGBoost, Scikit-learn |
| Data Processing | Pandas, NumPy |
| Backend | FastAPI, Uvicorn |
| Frontend | React, Vite |
| Styling | Tailwind CSS |
| 3D Visualization | Three.js, React Three Fiber, Drei |
| Model Storage | Joblib / Pickle |
| Version Control | Git, GitHub |

## Project Structure

```text
WaterTwin-Pharma-Wastewater-Digital-Twin/
│
├── app.py
├── model.py
├── requirements.txt
├── README.md
│
├── backend/
│   ├── app.py
│   └── model.py
│
├── data/
│   └── cleaned_wastewater.csv
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   └── services/
│   ├── public/
│   │   └── models/
│   │       └── pharma_wastewater.glb
│   ├── package.json
│   └── vite.config.js
│
├── wastewater_cod_xgboost_experimental.pkl
├── xgboost_feature_columns.pkl
├── wastewater_cod_model.pkl
├── wastewater_energy_model.pkl
│
├── compare_models.py
├── compare_xgboost.py
├── save_xgboost_model.py
└── tune_gradient_boosting.py
```

*Note: This is a simplified representation of the main project files.*

## Installation and Setup

### Prerequisites

Install the following:

- Python 3.x
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/indranimadugula/WaterTwin-Pharma-Wastewater-Digital-Twin.git
```

Navigate to the project directory:

```bash
cd WaterTwin-Pharma-Wastewater-Digital-Twin
```

### 2. Set Up the Python Backend

Create a virtual environment:

```powershell
python -m venv venv
```

Activate it in Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the Python dependencies:

```bash
pip install -r requirements.txt
```

Install XGBoost if it is not already included in the requirements:

```bash
pip install xgboost==3.5.0
```

### 3. Run the Backend API

From the project root directory, run:

```powershell
python -m uvicorn app:app --reload --host 127.0.0.1 --port 8000
```

The backend will be available at:

`http://127.0.0.1:8000`

Open the interactive API documentation:

`http://127.0.0.1:8000/docs`

### 4. Set Up and Run the Frontend

Open a second terminal and navigate to the frontend directory:

```powershell
cd frontend
```

Install the frontend dependencies:

```bash
npm install
```

Build the frontend for production:

```bash
npm run build
```

Start the production preview server:

```bash
npm run preview -- --host 127.0.0.1
```

Open the URL displayed in the terminal, usually:

`http://127.0.0.1:4173/`

Keep both the backend and frontend terminals running while testing the application.

## Dataset Attribution

This project uses the following dataset:

**Full Scale Waste Water Treatment Plant Data**

- Original Author: Arsh Anwar
- Source: Kaggle
- License: Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)

Dataset link:

https://www.kaggle.com/datasets/d4rklucif3r/full-scale-waste-water-treatment-plant-data

The dataset has been preprocessed and adapted for machine learning experiments.

## Project Team

Developed as a collaborative academic project by a team of six members.

## Future Enhancements

- Improve wastewater quality prediction performance.
- Enhance interactive 3D Digital Twin visualization.
- Integrate additional wastewater quality parameters.
- Explore real-time wastewater monitoring.
- Develop treatment process simulation.
- Investigate methods to support the production of cleaner water from pharmaceutical wastewater.

## License and Attribution

The project source code and dataset are subject to their respective licensing terms.

The adapted dataset retains the applicable CC BY-SA 4.0 obligations. Please refer to the original dataset license before redistributing the data.

---

**WaterTwin – Intelligent Insights for Sustainable Water Management.**
