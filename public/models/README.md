# 3D GLB Model Asset Directory

This directory contains the 3D model asset for the Pharmaceutical Wastewater Treatment Digital Twin.

### Active 3D Asset:
- **File**: `frontend/public/models/pharma_wastewater.glb`
- **Format**: glTF 2.0 Binary (`.glb`)
- **Loader**: React Three Fiber & `@react-three/drei` (`useGLTF('/models/pharma_wastewater.glb')`)
- **Appearance**: Rendered with clean industrial metallic grey appearance (`#94a3b8`, metalness: 0.65, roughness: 0.35) and multi-point industrial lighting in `DigitalTwinViewer.jsx`.
- **Viewport Features**:
  - Automatic centering with Drei `<Center>`.
  - Dynamic bounding box scaling to comfortably fit the viewport.
  - Automatic vertex normal computation for 3D depth and specular reflections.
  - OrbitControls (rotate, zoom, pan, and turntable auto-rotation).
  - Reset View button to restore the default camera perspective.
  - Suspense loading spinner and error boundary fallback protection.
---

# Machine Learning – COD Prediction

WaterTwin uses an XGBoost Regressor to predict Chemical Oxygen Demand (COD) in pharmaceutical wastewater.

### Model Comparison

Three machine learning algorithms were evaluated using a chronological train-test split.

| Model | Test R² | MAE | RMSE |
|---|---:|---:|---:|
| Random Forest | 0.6607 | 58.79 | 76.58 |
| Gradient Boosting | 0.6682 | 58.68 | 75.73 |
| **XGBoost** | **0.6837** | **57.01** | **73.94** |

### Selected Model: XGBoost

XGBoost achieved the best test-set results among the three evaluated models.

- R² Score: 0.6837
- MAE: 57.01
- RMSE: 73.94

### Backend Integration

- Framework: FastAPI
- Prediction Endpoint: `/predict-cod`
- Model: XGBoost Regressor
- Model Format: Pickle (`.pkl`)

The XGBoost model is integrated with the WaterTwin frontend through the FastAPI backend.