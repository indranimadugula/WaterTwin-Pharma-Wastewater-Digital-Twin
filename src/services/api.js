/**
 * FastAPI Backend Integration Service
 *
 * Backend:
 * http://127.0.0.1:8000
 *
 * Prediction endpoint:
 * POST /predict-cod
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || '';

/**
 * Predict COD using the real FastAPI + Random Forest backend.
 */
export async function predictCOD(inputData) {
  const startTime = performance.now();

  const payload = {
    average_outflow: Number(inputData.average_outflow),
    average_inflow: Number(inputData.average_inflow),
    energy_consumption: Number(inputData.energy_consumption),
    ammonia: Number(inputData.ammonia),
    bod: Number(inputData.bod),
    total_nitrogen: Number(inputData.total_nitrogen),
    average_temperature: Number(inputData.average_temperature),
    maximum_temperature: Number(inputData.maximum_temperature),
    minimum_temperature: Number(inputData.minimum_temperature),
    atmospheric_pressure: Number(inputData.atmospheric_pressure),
    average_humidity: Number(inputData.average_humidity),
    total_rainfall: Number(inputData.total_rainfall),
    average_visibility: Number(inputData.average_visibility),
    average_wind_speed: Number(inputData.average_wind_speed),
    maximum_wind_speed: Number(inputData.maximum_wind_speed),
    year: Number(inputData.year),
    month: Number(inputData.month),
    day: Number(inputData.day)
  };

  // Make sure no required field is missing or invalid.
  for (const [key, value] of Object.entries(payload)) {
    if (!Number.isFinite(value)) {
      throw new Error(`Invalid or missing value for ${key}`);
    }
  }

  const endpoint = API_BASE_URL
    ? `${API_BASE_URL}/predict-cod`
    : '/predict-cod';

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(
        `FastAPI responded with HTTP ${response.status}: ${response.statusText}`
      );
    }

    const data = await response.json();
    const duration = Math.round(performance.now() - startTime);

    return {
      predicted_cod: Number(data.predicted_cod),
      unit: data.unit || 'dataset COD unit',
      model: data.model || 'Tuned Random Forest',
      isLive: true,
      executionTimeMs: duration,
      source: 'FastAPI Backend (Live)'
    };
  } catch (error) {
    console.error('COD prediction failed:', error);

    throw new Error(
      'Unable to get COD prediction from FastAPI. Please make sure the backend server is running.'
    );
  }
}


/**
 * Check whether the FastAPI backend is running.
 */
export async function checkBackendHealth() {
  const endpoint = API_BASE_URL
    ? `${API_BASE_URL}/`
    : '/api/';

  const controller = new AbortController();

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 2000);

  try {
    const response = await fetch(endpoint, {
      signal: controller.signal
    });

    return response.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timeoutId);
  }
}
