const { GoogleGenAI } = require('@google/genai');

async function checkOp() {
    try {
        process.env.GOOGLE_APPLICATION_CREDENTIALS = './service-account.json';
        const ai = new GoogleGenAI({
            project: 'antigravity-ecommerce',
            location: 'us-central1',
            vertexai: {}
        });

        // The object
        const op = {
            name: 'projects/antigravity-ecommerce/locations/us-central1/publishers/google/models/veo-2.0-generate-001/operations/8f83241e-cccf-453f-b488-989b9055bcf1'
        };

        console.log(Object.keys(ai.models));

        // Wait, maybe the operation is retrieved via ai.models.getOperation or something?
        // Let's just check the returned object prototype in test_genai4
    } catch (e) {
        console.error(e);
    }
}
checkOp();