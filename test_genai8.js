const genai = require('@google/genai');
const fs = require('fs');

async function testVeoImage() {
    try {
        process.env.GOOGLE_APPLICATION_CREDENTIALS = './service-account.json';
        const ai = new genai.GoogleGenAI({
            project: 'antigravity-ecommerce',
            location: 'us-central1',
            vertexai: {}
        });

        const imageBytes = fs.readFileSync('uploads/1776229738316-9-DSC00723.jpg').toString('base64');

        // Test generation with image
        const response = await ai.models.generateVideos({
            model: 'veo-2.0-generate-001',
            prompt: "Zoom in from far to near. Introduce the product in a cinematic style.",
            config: {
                referenceImages: [
                    {
                        image: {
                            imageBytes: imageBytes,
                            mimeType: "image/jpeg"
                        },
                        referenceType: "SUBJECT" // Guessing 'SUBJECT' or 'STYLE' based on documentation
                    }
                ]
            }
        });

        console.log("Success!");
        console.log(response);
    } catch (e) {
        console.error("Error generating:");
        console.error(e);
    }
}

testVeoImage();