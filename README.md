# 💧 WaterTwin – Pharmaceutical Wastewater Digital Twin

### AI-Powered Wastewater Quality Prediction and Monitoring

## 📌 Project Overview

WaterTwin is an AI-powered Pharmaceutical Wastewater Digital Twin designed to support wastewater quality monitoring and treatment.

The project integrates Machine Learning, Python, FastAPI and 3D visualization to predict wastewater parameters and provide an interactive representation of a wastewater treatment system.

## 🎯 Problem Statement

Pharmaceutical wastewater contains pollutants that require careful monitoring and treatment. Traditional monitoring approaches can make it difficult to predict water quality changes efficiently.

WaterTwin explores how Artificial Intelligence and Digital Twin technology can support wastewater monitoring and predictive analysis.

## 💡 Proposed Solution

WaterTwin combines:
- Machine Learning for wastewater quality prediction.
- Data preprocessing and analysis.
- FastAPI backend for model predictions.
- Interactive frontend dashboard.
- 3D visualization of the pharmaceutical wastewater treatment system.

## 🛠️ Technologies Used

| Category | Technologies |
|---|---|
| Programming | Python, JavaScript |
| Machine Learning | Scikit-learn, Random Forest |
| Data Processing | Pandas, NumPy |
| Backend | FastAPI, Pydantic |
| Frontend | React, Vite, Tailwind CSS |
| Visualization | 3D GLB Model |

## ⚙️ Key Features

- COD (Chemical Oxygen Demand) prediction.
- Wastewater parameter analysis.
- Energy consumption prediction.
- Machine Learning integration.
- FastAPI-based prediction services.
- Interactive dashboard.
- 3D Digital Twin visualization.

## 🧠 Machine Learning

The project uses Random Forest-based predictive modelling to estimate wastewater quality parameters.

The COD prediction model is trained using preprocessed wastewater data.

The project also includes an energy prediction model.

## 📂 Project Structure

WaterTwin/
│
├── app.py
├── model.py
├── preprocessing.py
├── requirements.txt
├── wastewater_cod_model.pkl
├── wastewater_energy_model.pkl
├── cleaned_wastewater.csv
│
├── src/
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

## 🚀 Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/indranimadugula/WaterTwin-Pharma-Wastewater-Digital-Twin.git
cd WaterTwin-Pharma-Wastewater-Digital-Twin
```

### 2. Set up the Python backend

```bash
python -m venv venv
```

Activate the environment on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Start the backend API

```bash
uvicorn app:app --reload
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 4. Set up the frontend

Open a second terminal in the project root and run:

```bash
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.
## 📊 Dataset Attribution

The project uses the following original dataset:

**Full Scale Waste Water Treatment Plant Data**

- Original Author: Arsh Anwar
- Source: Kaggle
- License: Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)

Dataset: https://www.kaggle.com/datasets/d4rklucif3r/full-scale-waste-water-treatment-plant-data

The original dataset was preprocessed and adapted for machine-learning experiments using Python.

## 👩‍💻 Project Team

Developed as a collaborative academic project by a team of six members.

## 🔮 Future Enhancements

- Improved wastewater prediction accuracy.
- Real-time monitoring integration.
- Advanced treatment process simulation.
- Enhanced 3D Digital Twin interaction.
- Additional water quality prediction models.

## 📜 License

The project source code and original dataset are subject to their respective licensing terms. The adapted dataset retains the applicable CC BY-SA 4.0 obligations.

---

**WaterTwin – Intelligent Insights for Sustainable Water Management.** 💧
