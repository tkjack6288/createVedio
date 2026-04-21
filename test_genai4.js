const { GoogleGenAI } = require('@google/genai');

async function testVeo() {
    try {
        process.env.GOOGLE_APPLICATION_CREDENTIALS = './service-account.json';
        const ai = new GoogleGenAI({
            project: 'antigravity-ecommerce',
            location: 'us-central1',
            vertexai: {
                project: 'antigravity-ecommerce',
                location: 'us-central1'
            }
        });

        // Test generation
        const response = await ai.models.generateVideos({
            model: 'veo-2.0-generate-001',
            prompt: 'A beautiful sunset over the ocean'
        });

        console.log("Success!");
        console.log("Proto:", Object.getOwnPropertyNames(Object.getPrototypeOf(response)));
        for (const key in response) {
            if (typeof response[key] === 'function') console.log("Func:", key);
        }
    } catch (e) {
        console.error("Error generating:");
        console.error(e);
    }
}

testVeo();