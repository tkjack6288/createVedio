const { v1 } = require('@google-cloud/aiplatform');

async function testOps() {
    process.env.GOOGLE_APPLICATION_CREDENTIALS = './service-account.json';
    const clientOptions = { apiEndpoint: 'us-central1-aiplatform.googleapis.com' };
    const predictionServiceClient = new v1.PredictionServiceClient(clientOptions);

    console.log(!!predictionServiceClient.operationsClient);

    // Attempt to poll using predictionServiceClient.operationsClient.getOperation
    try {
        const [op] = await predictionServiceClient.operationsClient.getOperation({
            name: 'projects/antigravity-ecommerce/locations/us-central1/publishers/google/models/veo-2.0-generate-001/operations/6cf77f2e-e5ee-4802-b6e1-9fd61a9165e1'
        });
        console.log(op);
    } catch (e) {
        console.error("Ops get failed:", e.message);
    }
}
testOps();