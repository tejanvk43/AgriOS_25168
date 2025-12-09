const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');
const { extractSoilFromImage } = require('./controllers/aiController');

// Mock Express
dotenv.config();

const mockRes = {
    json: (data) => console.log("JSON Response:", JSON.stringify(data, null, 2)),
    status: (code) => {
        console.log("Status Code:", code);
        return mockRes;
    }
};

// Create a dummy image file for testing if not exists
const testImagePath = path.join(__dirname, 'test_soil_card.txt');
if (!fs.existsSync(testImagePath)) {
    fs.writeFileSync(testImagePath, "Dummy Image Content");
}

const mockReq = {
    file: {
        path: testImagePath,
        mimetype: 'image/jpeg', // Fake mimetype
        originalname: 'test.jpg'
    }
};

async function runTest() {
    console.log("Running extractSoilFromImage test...");
    try {
        await extractSoilFromImage(mockReq, mockRes);
    } catch (e) {
        console.error("Test Failed:", e);
    }
}

runTest();
