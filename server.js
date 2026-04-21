const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const { GoogleAuth } = require('google-auth-library');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Setup storage for uploaded images
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const dir = 'uploads/';
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir);
        }
        cb(null, dir);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage: storage });

const { spawn } = require('child_process');

// Ensure output directory exists
const outputDir = 'public/output/';
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

// 記憶體中儲存任務狀態 (實務上應使用資料庫或 Redis)
const jobs = {};

// Generate video endpoint (建立任務)
app.post('/api/generate-video', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: '請上傳圖片 (No image uploaded)' });
        }

        const style = req.body.style || 'default';
        const customPrompt = req.body.customPrompt || '';
        const imagePath = req.file.path;

        console.log(`Received request: Image=${imagePath}, Style=${style}, CustomPrompt=${customPrompt}`);

        // 產生一個唯一任務 ID
        const jobId = 'job_' + Date.now() + '_' + Math.floor(Math.random() * 1000);

        // 建立任務狀態為 processing
        jobs[jobId] = {
            status: 'processing',
            createdAt: Date.now(),
            style: style
        };

        // 真實呼叫 Veo API
        const { GoogleGenAI } = require('@google/genai');
        process.env.GOOGLE_APPLICATION_CREDENTIALS = './service-account.json';
        const ai = new GoogleGenAI({
            project: 'antigravity-ecommerce',
            location: 'us-central1',
            vertexai: {}
        });

        const imageBytes = fs.readFileSync(imagePath).toString('base64');
        const mimeType = req.file.mimetype || 'image/jpeg';

        // 依上傳的圖片，鏡頭由遠到近，依所選的風格介紹商品
        // 加入 "Smooth continuous motion, no static frames" 確保影片不會有卡住或靜止的感覺
        let promptText = `A camera slowly zooms in from far to near. An engaging video introducing the product in the image. The video must feature smooth, continuous, and dynamic motion. Do not freeze or stay static. Style: ${style}.`;
        if (customPrompt.trim()) {
            promptText += ` Additional instructions: ${customPrompt.trim()}`;
        }

        const operation = await ai.models.generateVideos({
            model: 'veo-2.0-generate-001',
            prompt: promptText,
            config: {
                referenceImages: [
                    {
                        image: {
                            imageBytes: imageBytes,
                            mimeType: mimeType
                        },
                        referenceType: "ASSET"
                    }
                ]
            }
        });

        jobs[jobId].operationName = operation.name;
        console.log(`Vertex AI Veo Job created: ${operation.name}`);

        // 回傳任務 ID 給前端
        res.json({
            success: true,
            message: '影片產生任務已建立',
            jobId: jobId
        });

    } catch (error) {
        console.error('Error creating video job:', error);
        res.status(500).json({ error: '建立任務時發生錯誤' });
    }
});

// 查詢任務進度 endpoint
app.get('/api/job-status', async (req, res) => {
    try {
        const jobId = req.query.jobId;
        if (!jobId || !jobs[jobId]) {
            return res.status(404).json({ error: '找不到該任務' });
        }

        const job = jobs[jobId];

        // 查詢真正的 Vertex AI Veo 狀態
        if (job.status === 'processing' && job.operationName) {
            const { GoogleGenAI, GenerateVideosOperation } = require('@google/genai');
            process.env.GOOGLE_APPLICATION_CREDENTIALS = './service-account.json';
            const ai = new GoogleGenAI({
                project: 'antigravity-ecommerce',
                location: 'us-central1',
                vertexai: {}
            });

            const opInstance = Object.create(GenerateVideosOperation.prototype);
            opInstance.name = job.operationName;

            const status = await ai.operations.getVideosOperation({ operation: opInstance });

            if (status.done) {
                if (status.error) {
                    console.error("Veo generation error:", status.error);
                    job.status = 'failed';
                } else if (status.response && status.response.generatedVideos && status.response.generatedVideos.length > 0) {
                    const videoBase64 = status.response.generatedVideos[0].video.videoBytes;
                    if (videoBase64) {
                        const videoFilename = `video_${jobId}.mp4`;
                        const videoFilePath = path.join(__dirname, 'public', 'output', videoFilename);
                        fs.writeFileSync(videoFilePath, Buffer.from(videoBase64, 'base64'));

                        job.status = 'completed';
                        job.videoUrl = `/output/${videoFilename}`;
                    } else {
                        job.status = 'failed';
                    }
                } else {
                    job.status = 'failed';
                }
            }
        }

        res.json({
            success: true,
            jobId: jobId,
            status: job.status,
            videoUrl: job.videoUrl
        });

    } catch (error) {
        console.error('Error checking job status:', error);
        res.status(500).json({ error: '查詢狀態時發生錯誤' });
    }
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
