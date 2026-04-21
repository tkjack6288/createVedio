const { google } = require('googleapis');

async function testOperation() {
    try {
        const auth = new google.auth.GoogleAuth({
            keyFile: './service-account.json',
            scopes: ['https://www.googleapis.com/auth/cloud-platform']
        });

        // Initialize vertex ai or generic aiplatform
        // AI Platform v1
        const aiplatform = google.aiplatform({
            version: 'v1',
            auth: auth
        });

        const name = 'projects/antigravity-ecommerce/locations/us-central1/publishers/google/models/veo-2.0-generate-001/operations/6cf77f2e-e5ee-4802-b6e1-9fd61a9165e1';

        // Let's see if we can get it
        console.log("Fetching operation...");
        const res = await aiplatform.projects.locations.operations.get({
            name: name
        });
        console.log("Result:", res.data);
    } catch (e) {
        console.error("Error:", e.message);
    }
}
testOperation();