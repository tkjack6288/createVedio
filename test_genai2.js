const { GoogleGenAI } = require('@google/genai');
const { GoogleAuth } = require('google-auth-library');

async function testGenAI2() {
    try {
        process.env.GOOGLE_APPLICATION_CREDENTIALS = './service-account.json';
        const ai = new GoogleGenAI({
            project: 'antigravity-ecommerce',
            location: 'us-central1'
        });

        // Test generation
        const response = await ai.models.generateImages({
            model: 'veo-2.0-generate-001',
            prompt: 'A beautiful sunset over the ocean'
        });

        console.log("Success!");
        console.log(response);
    } catch (e) {
        console.error("Error generating:");
        console.error(e);
    }
}

testGenAI2();