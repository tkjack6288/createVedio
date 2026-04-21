const { GoogleGenAI, GenerateVideosOperation } = require('@google/genai');

async function checkOp() {
    process.env.GOOGLE_APPLICATION_CREDENTIALS = './service-account.json';
    const ai = new GoogleGenAI({
        project: 'antigravity-ecommerce',
        location: 'us-central1',
        vertexai: {}
    });

    const opInstance = Object.create(GenerateVideosOperation.prototype);
    opInstance.name = 'projects/antigravity-ecommerce/locations/us-central1/publishers/google/models/veo-2.0-generate-001/operations/fdb93fec-56c6-48d0-9d02-6ee59ab15b24';

    try {
        const status = await ai.operations.getVideosOperation({ operation: opInstance });
        console.log(status);
        if (status.error) {
            console.error("Operation Error:", status.error);
        }
    } catch (e) {
        console.error(e);
    }
}
checkOp();