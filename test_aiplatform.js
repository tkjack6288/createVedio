const { PredictionServiceClient } = require('@google-cloud/aiplatform');
const fs = require('fs');

async function main() {
    process.env.GOOGLE_APPLICATION_CREDENTIALS = './service-account.json';
    const projectId = 'antigravity-ecommerce';
    const location = 'us-central1';

    const clientOptions = {
        apiEndpoint: 'us-central1-aiplatform.googleapis.com',
    };

    const predictionServiceClient = new PredictionServiceClient(clientOptions);

    const endpoint = `projects/${projectId}/locations/${location}/publishers/google/models/veo-2.0-generate-001`;

    const request = {
        endpoint,
        instances: [{
            prompt: "A beautiful sunset over the ocean",
        }],
        parameters: {
            sampleCount: 1,
        }
    };

    console.log("Calling Veo with predictLongRunning...");
    const [operation] = await predictionServiceClient.predictLongRunning(request);
    console.log("Operation started:", operation.name);

    console.log("Waiting for result...");
    const [response] = await operation.promise();
    console.log("Result:", response);
}
main().catch(console.error);