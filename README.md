# 🌾 AgriOS - Smart Farming Platform

[![React](https://img.shields.io/badge/React-18.0-blue.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-22.x-green.svg)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> An AI-powered agricultural assistance platform designed for Indian farmers, providing intelligent crop recommendations, pest diagnosis, weather forecasting, and multilingual support in 20+ Indian languages.

![AgriOS Banner](C:/Users/pteja/.gemini/antigravity/brain/cb3a6251-9227-4ee9-9ff1-cae06442aba2/agri_os_favicon_1765282909832.png)

---

## 📋 What This Project Does

AgriOS is a comprehensive digital platform that empowers farmers with:
- **Live AI Assistant** with voice and vision capabilities
- **Crop Recommendations** based on soil health data
- **Pest & Disease Diagnosis** using image recognition
- **Real-time Weather Forecasts** for their registered fields
- **Multilingual Support** in 20+ Indian languages
- **Land Record Management** and verification

---

## 🎯 Problem Statement & Solution

### Problem
Indian farmers face multiple challenges:
- Lack of timely, personalized agricultural advice
- Language barriers in accessing digital farming tools
- Difficulty in identifying crop diseases and pests
- Limited access to weather data and market information
- Complex decision-making for crop selection

### Solution
AgriOS provides a **unified, AI-powered platform** that:
- Delivers instant agricultural guidance in the farmer's native language
- Uses computer vision to identify pests and diseases from photos
- Analyzes soil health data to recommend optimal crops
- Integrates real-time weather and market intelligence
- Makes advanced farming technology accessible through a simple, mobile-friendly interface

---

## ✨ Features

### 🤖 AI-Powered Tools
- **Live AI Agent**: Real-time voice and video interaction with AI (supports camera annotations)
- **Smart Crop Recommendation**: Soil-based crop suggestions with profitability analysis
- **Pest Doctor**: AI diagnosis of crop diseases with organic and chemical remedies
- **Multilingual Voice Recognition**: Speech input in 20+ Indian languages

### 🌤️ Data Intelligence
- **Weather Integration**: 7-day forecasts from OpenMeteo API
- **Soil Health Analysis**: N-P-K extraction from Soil Health Card photos
- **Market Trends**: Real-time commodity pricing (placeholder for integration)

### 🌍 Accessibility
- **20+ Indian Languages**: Hindi, Telugu, Tamil, Bengali, Marathi, Gujarati, Kannada, Malayalam, Punjabi, Odia, and more
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Dark/Light Mode**: User-preferred theme support

### 🔐 User Management
- **Role-Based Access**: Farmer, Admin, Godown Manager, Government Body
- **Land Record Verification**: Secure land ownership tracking
- **JWT Authentication**: Token-based secure sessions

---

## 🛠️ Technologies Used

### Frontend
- **React 18** with Vite for fast builds
- **TailwindCSS** for modern, responsive UI
- **i18next** for internationalization
- **React Webcam** for camera integration
- **Framer Motion** for animations
- **Lucide Icons** for UI elements

### Backend
- **Node.js** with Express.js
- **PostgreSQL** with Sequelize ORM
- **JWT** for authentication
- **Multer** for file uploads

### AI & APIs
- **Google Gemini API** for AI vision and text generation
- **OpenMeteo API** for weather data
- **Web Speech API** for voice recognition

### DevOps
- **Nodemon** for development
- **dotenv** for environment management

---

## 🚀 Steps to Install and Run

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL 14+
- Google Gemini API key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/agrios.git
   cd agrios
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Configure Environment Variables** (see below)

5. **Initialize Database**
   ```bash
   cd backend
   # Database tables will auto-create on first run
   ```

### Running the Application

**Backend** (Terminal 1)
```bash
cd backend
npm run dev
# Server runs on http://localhost:5000
```

**Frontend** (Terminal 2)
```bash
cd frontend
npm run dev
# App runs on http://localhost:5173
```

Access the application at **http://localhost:5173**

---

## 🔑 Required Environment Variables

### Backend `.env` (create in `backend/` directory)

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database (PostgreSQL)
DB_HOST=localhost
DB_PORT=5432
DB_NAME=agrios_db
DB_USER=postgres
DB_PASSWORD=your_postgres_password

# Authentication
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# AI API
GEMINI_API_KEY=your_google_gemini_api_key_here

# File Upload
MAX_FILE_SIZE=5242880
```

### Frontend `.env` (create in `frontend/` directory)

```env
VITE_API_BASE_URL=http://localhost:5000
```

### How to Get API Keys

**Google Gemini API Key:**
1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Create a new API key
3. Copy and paste into `GEMINI_API_KEY`

**PostgreSQL Setup:**
1. Install PostgreSQL from [postgresql.org](https://www.postgresql.org/download/)
2. Create a database: `CREATE DATABASE agrios_db;`
3. Update credentials in backend `.env`

---

## 📸 Screenshots & Demo

### Landing Page
*A modern, glassmorphic design with animated backgrounds*

### Live AI Assistant
*Real-time camera feed with voice input and AI responses in multiple languages*

### Crop Recommendation
*Soil-based AI analysis with profitability metrics*

### Pest Doctor
*Upload crop photos for instant disease diagnosis*

---

## 📚 Project Structure

```
agrios/
├── backend/              # Node.js + Express API
│   ├── config/          # Database config
│   ├── controllers/     # Route handlers
│   ├── models/          # Sequelize models
│   ├── routes/          # API endpoints
│   ├── utils/           # Helpers (Gemini client)
│   └── server.js        # Entry point
│
├── frontend/            # React + Vite app
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Route pages
│   │   ├── services/    # API clients
│   │   ├── locales/     # i18n translations
│   │   └── context/     # React contexts
│   └── index.html
│
└── README.md
```

---

## 🧪 Sample Usage

### Registering a New Farmer
1. Navigate to `/register`
2. Enter mobile number and password
3. Verify land record (survey number, location)
4. Complete registration

### Getting Crop Recommendation
1. Go to "Crop Recommendation" page
2. Upload Soil Health Card photo OR manually enter N-P-K values
3. Set investment budget
4. Click "Analyze & Recommend"
5. View AI-generated crop suggestions with profitability analysis
6. Download report as PDF

### Using Live AI (Voice Mode)
1. Open "AI Agent" page
2. Select your language from dropdown
3. Click microphone icon
4. Ask questions like "What fertilizer for tomatoes?"
5. AI responds in your selected language

---

## 🌐 Supported Languages

English, हिंदी, తెలుగు, தமிழ், বাংলা, मराठी, ગુજરાતી, ಕನ್ನಡ, മലയാളം, ਪੰਜਾਬੀ, ଓଡ଼ିଆ, اردو, অসমীয়া, संस्कृत, भोजपुरी, and more

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Authors

- **Your Name** - [GitHub](https://github.com/yourusername)

---

## 🙏 Acknowledgments

- Google Gemini AI for powering intelligent recommendations
- OpenMeteo for weather data
- Indian farmers for inspiring this project
- Open-source community for amazing tools

---

## 📞 Support

For issues and questions:
- **Email**: support@agrios.com
- **Issues**: [GitHub Issues](https://github.com/yourusername/agrios/issues)

---

<div align="center">
  <strong>Made with ❤️ for Indian Farmers</strong>
</div>
