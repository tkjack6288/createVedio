const { v1 } = require('@google-cloud/aiplatform');

async function testOps() {
    process.env.GOOGLE_APPLICATION_CREDENTIALS = './service-account.json';
    const clientOptions = { apiEndpoint: 'us-central1-aiplatform.googleapis.com' };
    const operationsClient = new v1.PipelineServiceClient(clientOptions); // Wait, PipelineServiceClient doesn't have operations. Let's see how to get operations client.

    // There isn't an explicit OperationsClient exported usually, but let's check
    console.log(Object.keys(v1));
}
testOps();