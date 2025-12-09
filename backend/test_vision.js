const { callGeminiWithRetry } = require('./utils/geminiClient');
const fs = require('fs');
require('dotenv').config();

// Minimal 1x1 Red Pixel PNG Base64
const BASE64_IMAGE = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKwMTQAAAABJRU5ErkJggg==";

async function testVision() {
    console.log("Testing Vision API with gemini-1.5-flash...");

    const prompt = "What color is this image?";
    const model = "gemini-2.0-flash";

    const content = [{
        parts: [
            { text: prompt },
            { inlineData: { mimeType: "image/png", data: BASE64_IMAGE } }
        ]
    }];

    try {
        const result = await callGeminiWithRetry(model, { contents: content });
        console.log("Success!");
        console.log("Response:", result.candidates[0].content.parts[0].text);
    } catch (error) {
        console.error("Vision Test Failed!");
        console.error("Error:", error.message);
        if (error.response) {
            console.error("Status:", error.response.status);
            console.error("Data:", JSON.stringify(error.response.data, null, 2));
        }
    }
}

testVision();
