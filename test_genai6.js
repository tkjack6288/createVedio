const { GoogleGenAI } = require('@google/genai');

async function testVeoPoll() {
    try {
        process.env.GOOGLE_APPLICATION_CREDENTIALS = './service-account.json';
        const ai = new GoogleGenAI({
            project: 'antigravity-ecommerce',
            location: 'us-central1',
            vertexai: {}
        });

        const opName = 'projects/antigravity-ecommerce/locations/us-central1/publishers/google/models/veo-2.0-generate-001/operations/8f83241e-cccf-453f-b488-989b9055bcf1';
        const status = await ai.operations.getVideosOperation({ operation: { name: opName } });
        console.log(status);
        console.log(JSON.stringify(status, null, 2));

    } catch (e) {
        console.error(e);
    }
}
testVeoPoll();