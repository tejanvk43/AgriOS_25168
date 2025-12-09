const axios = require('axios');

async function testRecommend() {
    try {
        console.log("Testing Crop Recommendation with landId...");
        const response = await axios.post('http://localhost:5000/api/ai/recommend', {
            budget: "50000",
            soilData: { N: 140, P: 40, K: 150, pH: 6.5 },
            language: "hi",
            landId: 123 // Dummy ID to test DB interaction
        });
        console.log("Success:", JSON.stringify(response.data, null, 2).substring(0, 500) + "...");
    } catch (error) {
        console.error("Error Status:", error.response?.status);
        console.error("Error Message:", JSON.stringify(error.response?.data || error.message, null, 2));
    }
}

testRecommend();
