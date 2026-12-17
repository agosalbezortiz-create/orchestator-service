const crypto = require("crypto");

const ACQUISITION_URL = process.env.ACQUISITION_URL;
const PREDICTION_URL = process.env.PREDICTION_URL;

async function executePrediction() {
    const correlationId = crypto.randomUUID();
    const startTime = performance.now();

    // Solicitar una muestra al servicio de adquisición
    const acquisitionResponse = await fetch(ACQUISITION_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "x-correlation-id": correlationId
        }
    });

    if (!acquisitionResponse.ok) {
        throw new Error("Error en el servicio de adquisición");
    }

    const sample = await acquisitionResponse.json();

    if (!sample.dataId || !Array.isArray(sample.features)) {
        throw new Error("Respuesta de adquisición no válida");
    }

    // Solicitar la predicción
    const predictionResponse = await fetch(PREDICTION_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            features: sample.features,
            dataId: sample.dataId,
            source: "KUNNA",
            correlationId
        })
    });

    if (!predictionResponse.ok) {
        throw new Error("Error en el servicio de predicción");
    }

    const prediction = await predictionResponse.json();

    const latencyMs = Number(
        (performance.now() - startTime).toFixed(2)
    );

    return {
        correlationId,
        dataId: sample.dataId,
        predictionId: prediction.predictionId,
        prediction: prediction.prediction,
        timestamp: prediction.timestamp,
        latencyMs
    };
}

module.exports = {
    executePrediction
};