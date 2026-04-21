const { GoogleGenAI, GenerateVideosOperation } = require('@google/genai');

async function testPoll() {
    process.env.GOOGLE_APPLICATION_CREDENTIALS = './service-account.json';
    const ai = new GoogleGenAI({
        project: 'antigravity-ecommerce',
        location: 'us-central1',
        vertexai: {}
    });

    const opInstance = Object.create(GenerateVideosOperation.prototype);
    opInstance.name = 'projects/antigravity-ecommerce/locations/us-central1/publishers/google/models/veo-2.0-generate-001/operations/8f83241e-cccf-453f-b488-989b9055bcf1';

    try {
        const status = await ai.operations.getVideosOperation({ operation: opInstance });
        console.log(status);
    } catch (e) {
        console.error(e);
    }
}

testPoll();