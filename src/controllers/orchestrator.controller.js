const orchestratorService = require("../services/orchestrator.service");

function health(req, res) {
    res.status(200).json({
        status: "ok",
        service: "orchestrator-service"
    });
}

async function orchestrateSample(req, res) {
    try {
        const result = await orchestratorService.executePrediction();

        res.status(200).json(result);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
}

module.exports = {
    health,
    orchestrateSample
};