const { GoogleGenAI } = require('@google/genai');

async function check() {
    process.env.GOOGLE_APPLICATION_CREDENTIALS = './service-account.json';
    const ai = new GoogleGenAI({ vertexai: { project: 'antigravity-ecommerce', location: 'us-central1' } });
    console.log(ai.vertexai);
    console.log(ai.apiClient.apiKey);
}
check();