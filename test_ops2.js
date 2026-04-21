const { GoogleGenAI } = require('@google/genai');

async function testOpsProto() {
    process.env.GOOGLE_APPLICATION_CREDENTIALS = './service-account.json';
    const ai = new GoogleGenAI({
        project: 'antigravity-ecommerce',
        location: 'us-central1',
        vertexai: {}
    });

    console.log(Object.getOwnPropertyNames(Object.getPrototypeOf(ai.operations)));
}
testOpsProto();