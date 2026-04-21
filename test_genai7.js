const genai = require('@google/genai');

async function testVeoPollObj() {
    try {
        process.env.GOOGLE_APPLICATION_CREDENTIALS = './service-account.json';
        const ai = new genai.GoogleGenAI({
            project: 'antigravity-ecommerce',
            location: 'us-central1',
            vertexai: {}
        });

        const opName = 'projects/antigravity-ecommerce/locations/us-central1/publishers/google/models/veo-2.0-generate-001/operations/8f83241e-cccf-453f-b488-989b9055bcf1';

        const opInstance = Object.create(genai.GenerateVideosOperation.prototype);
        opInstance.name = opName;

        const status = await ai.operations.getVideosOperation({ operation: opInstance });
        console.log(status);
        console.log(JSON.stringify(status, null, 2));

    } catch (e) {
        console.error(e);
    }
}
testVeoPollObj();