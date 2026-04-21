const { GoogleAuth } = require('google-auth-library');

async function testPoll() {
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

        const operationName = 'projects/antigravity-ecommerce/locations/us-central1/operations/6cf77f2e-e5ee-4802-b6e1-9fd61a9165e1';
        const endpoint = `https://${location}-aiplatform.googleapis.com/v1/${operationName}`;

        console.log('Calling:', endpoint);

        const fetchResponse = await fetch(endpoint, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            }
        });

        const text = await fetchResponse.text();
        console.log('Status:', fetchResponse.status);
        console.log('Response:', text.substring(0, 1000));

    } catch (err) {
        console.error(err);
    }
}
testPoll();