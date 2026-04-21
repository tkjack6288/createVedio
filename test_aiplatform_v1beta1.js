const { v1beta1 } = require('@google-cloud/aiplatform');
console.log(Object.keys(v1beta1));
const clientOptions = { apiEndpoint: 'us-central1-aiplatform.googleapis.com' };
const predictionServiceClient = new v1beta1.PredictionServiceClient(clientOptions);
console.log("predictLongRunning in v1beta1:", !!predictionServiceClient.predictLongRunning);
