const { GoogleAuth } = require('google-auth-library');

async function testV1beta1() {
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

        const operationName = 'projects/antigravity-ecommerce/locations/us-central1/publishers/google/models/veo-2.0-generate-001/operations/6cf77f2e-e5ee-4802-b6e1-9fd61a9165e1';

        const opName2 = 'projects/antigravity-ecommerce/locations/us-central1/operations/6cf77f2e-e5ee-4802-b6e1-9fd61a9165e1';
        // Try v1beta1 exact name
        const endpoint1 = `https://${location}-aiplatform.googleapis.com/v1beta1/${opName2}`;
        console.log('GET', endpoint1);
        const res1 = await fetch(endpoint1, {
            headers: { 'Authorization': `Bearer ${accessToken}` }
        });
        console.log(res1.status, (await res1.text()).substring(0, 300));

    } catch (err) {
        console.error(err);
    }
}
testV1beta1();