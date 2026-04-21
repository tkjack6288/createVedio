const { GoogleGenAI, GenerateVideosOperation } = require('@google/genai');

async function testStruct() {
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
        console.log(Object.keys(status.response.generatedVideos[0]));
        console.log(status.response.generatedVideos[0].video ? 'has video' : 'no video');
        console.log(status.response.generatedVideos[0].video.videoBytes ? 'has videoBytes' : 'no videoBytes');
        console.log(status.response.generatedVideos[0].video.uri ? 'has uri' : 'no uri');
    } catch (e) {
        console.error(e);
    }
}
testStruct();