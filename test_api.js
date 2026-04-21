const { GoogleAuth } = require('google-auth-library');

async function test() {
    try {
        const projectId = 'antigravity-ecommerce';
        const location = 'us-central1';

        const auth = new GoogleAuth({
            keyFile: './service-account.json',
            scopes: ['https://www.googleapis.com/auth/cloud-platform']
        });

        const client = await auth.getClient();
        const tokenResponse = await client.getAccessToken();
        const accessToken = tokenResponse.token;

        const endpoint = `https://${location}-aiplatform.googleapis.com/v1/projects/${projectId}/locations/${location}/publishers/google/models/veo-2.0-generate-001:predictLongRunning`;

        console.log('Token:', accessToken.substring(0, 20) + '...');
        console.log('Calling:', endpoint);

        const requestBody = {
            instances: [
                {
                    prompt: "A beautiful sunset over the ocean",
                }
            ],
            parameters: {
                sampleCount: 1
            }
        };

        const fetchResponse = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody)
        });

        const data = await fetchResponse.json();
        console.log('Status:', fetchResponse.status);
        console.log('Response:', JSON.stringify(data, null, 2).substring(0, 500));

    } catch (err) {
        console.error(err);
    }
}
test();
