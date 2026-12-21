# 💧 WaterTwin – Pharmaceutical Wastewater Digital Twin

### AI-Based Wastewater Quality Prediction and Digital Twin Visualization

![Project Status](https://img.shields.io/badge/Status-In%20Progress-orange)
![Python](https://img.shields.io/badge/Python-3.x-blue)
![Machine Learning](https://img.shields.io/badge/Machine%20Learning-Random%20Forest-green)
![Backend](https://img.shields.io/badge/Backend-FastAPI-teal)
![Frontend](https://img.shields.io/badge/Frontend-React-61DAFB)

## 📌 Project Overview

**WaterTwin** is an AI-powered Pharmaceutical Wastewater Digital Twin project being developed to support wastewater quality monitoring, prediction, and treatment planning.

The project combines Machine Learning, data processing, a FastAPI backend, a React frontend, and 3D visualization to represent a pharmaceutical wastewater treatment system.

The long-term objective is to explore how intelligent prediction and digital twin technology can support the treatment of pharmaceutical wastewater and help produce cleaner water.

> **Project Status:** In Progress – Development and integration of the machine learning models, backend API, frontend dashboard, and 3D visualization are ongoing.

## 🎯 Problem Statement

Pharmaceutical wastewater can contain pollutants that require careful monitoring and effective treatment before discharge or reuse.

Conventional monitoring approaches may not always provide predictive insights into changes in wastewater quality.

WaterTwin explores the use of Artificial Intelligence and Digital Twin technology to support wastewater quality prediction and treatment-related decision-making.

## 💡 Proposed Solution

WaterTwin aims to combine the following components:

- Machine Learning models for wastewater quality prediction.
- Data preprocessing and analysis.
- FastAPI backend for serving model predictions.
- React-based dashboard for presenting information.
- 3D visualization of a pharmaceutical wastewater treatment system.

## ⚙️ Current Features and Development

- COD (Chemical Oxygen Demand) prediction using a Random Forest model.
- Preprocessed wastewater dataset for model development.
- FastAPI-based prediction API.
- Trained COD and energy prediction model files included in the repository.
- React frontend project structure.
- 3D wastewater treatment model in GLB format.

Some frontend and digital twin integration work is still under development.

## 🧠 Machine Learning

The project uses **Random Forest-based machine learning** for wastewater-related predictive analysis.

Current model components include:

- **COD Prediction:** Estimates Chemical Oxygen Demand from wastewater input parameters.
- **Energy Prediction:** An additional trained model included for energy consumption estimation.

The models are developed using preprocessed wastewater data and Scikit-learn.

Predictions are intended for project demonstration and experimentation. They are not a substitute for laboratory testing or certified wastewater treatment measurements.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Programming Languages | Python, JavaScript |
| Machine Learning | Scikit-learn, Random Forest |
| Data Processing | Pandas, NumPy |
| Backend | FastAPI, Uvicorn |
| Frontend | React, Vite |
| Styling | Tailwind CSS |
| 3D Visualization | Three.js, React Three Fiber |
| Model Storage | Joblib / Pickle model files |

## 📂 Project Structure

```text
WaterTwin-Pharma-Wastewater-Digital-Twin/
│
├── app.py
├── model.py
├── preprocessing.py
├── requirements.txt
│
├── wastewater_cod_model.pkl
├── wastewater_energy_model.pkl
├── cleaned_wastewater.csv
│
├── src/
│   └── Frontend source files
│
├── public/
│   └── models/
│       └── pharma_wastewater.glb
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
│
├── .env.example
├── .gitignore
└── README.md
```

## 🚀 Installation and Setup

### Prerequisites

Install the following before running the project:

- Python 3.x
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/indranimadugula/WaterTwin-Pharma-Wastewater-Digital-Twin.git
```

```bash
cd WaterTwin-Pharma-Wastewater-Digital-Twin
```

### 2. Set Up the Python Backend

Create a virtual environment:

```bash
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

### 3. Run the Backend API

Start the FastAPI server:

```bash
python -m uvicorn app:app --reload
```

The backend will be available at:

```text
http://127.0.0.1:8000
```

Open the interactive API documentation:

```text
http://127.0.0.1:8000/docs
```

### 4. Set Up and Run the Frontend

Open a **second terminal** in the project root directory.

Install the frontend dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

Keep the backend and frontend terminals running while testing the application.

## 📊 Dataset Attribution

This project uses the following dataset:

**Full Scale Waste Water Treatment Plant Data**

- Original Author: Arsh Anwar
- Source: Kaggle
- License: Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)

Dataset link:

https://www.kaggle.com/datasets/d4rklucif3r/full-scale-waste-water-treatment-plant-data

The dataset has been preprocessed and adapted for machine learning experiments.

## 👩‍💻 Project Team

Developed as a collaborative academic project by a team of six members.

## 🔮 Future Enhancements

- Improve wastewater quality prediction performance.
- Complete frontend dashboard integration.
- Enhance interactive 3D Digital Twin visualization.
- Integrate additional wastewater quality parameters.
- Explore real-time monitoring capabilities.
- Develop and evaluate treatment process simulation.
- Investigate methods to support the production of cleaner water from pharmaceutical wastewater.

## 📜 License and Attribution

The project source code and dataset are subject to their respective licensing terms.

The adapted dataset retains the applicable CC BY-SA 4.0 obligations. Please refer to the original dataset license before redistributing the data.

---

**WaterTwin – Intelligent Insights for Sustainable Water Management. 💧**


