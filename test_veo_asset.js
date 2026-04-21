const { GoogleGenAI } = require('@google/genai');
const fs = require('fs');

async function testVeoAsset() {
    process.env.GOOGLE_APPLICATION_CREDENTIALS = './service-account.json';
    const ai = new GoogleGenAI({
        project: 'antigravity-ecommerce',
        location: 'us-central1',
        vertexai: {}
    });

    const imageBytes = fs.readFileSync('uploads/1776229738316-9-DSC00723.jpg').toString('base64');

    try {
        const operation = await ai.models.generateVideos({
            model: 'veo-2.0-generate-001',
            prompt: "A camera slowly zooms in from far to near. An engaging video introducing the product in the image. Style: cinematic.",
            config: {
                referenceImages: [
                    {
                        image: {
                            imageBytes: imageBytes,
                            mimeType: "image/jpeg"
                        },
                        referenceType: "ASSET"
                    }
                ]
            }
        });
        console.log("Operation started:", operation.name);
    } catch (e) {
        console.error("Error:", e);
    }
}
testVeoAsset();