# Intellia

A unified AI-powered personal productivity application built with React Native and Expo.

## Features

### 🤖 AI Assist
- Text understanding with multiple modes: Meaning, Rephrase, Translate, Simplify
- Powered by Google Gemini API
- Chat-like interface for natural interaction

### ✅ Tasks Management
- Create, edit, and delete tasks
- Priority levels (Low, Medium, High)
- Status tracking (To Do, In Progress, Done)
- Due dates and filtering

### 📅 Calendar
- Interactive calendar with event management
- Day/Week/Month views
- Color-coded events
- Event details with time slots

### ⏰ Reminders
- Time-based reminders
- Repeat options (Daily, Weekly, Monthly)
- Completion tracking

### 🔐 Secure Vault
- Password management with encryption
- Biometric authentication (Fingerprint/Face ID)
- Categories (Apps, Websites, Notes)
- Password generator

## Tech Stack

### Frontend
- React Native with Expo
- TypeScript
- React Navigation (Bottom Tabs + Stack)
- AsyncStorage for local data
- Expo SecureStore for encrypted data
- Expo Local Authentication for biometrics

### Backend
- Node.js with Express
- Google Gemini AI API
- RESTful API architecture

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your mobile device

### Installation

1. Clone the repository
2. Install frontend dependencies:
```bash
cd intellia
npm install
```

3. Install backend dependencies:
```bash
cd backend
npm install
```

4. Configure Gemini API:
   - Copy `backend/.env.example` to `backend/.env`
   - Add your Gemini API key

### Running the App

1. Start the backend server:
```bash
cd backend
npm start
```

2. Start the Expo development server:
```bash
cd intellia
npx expo start
```

3. Scan the QR code with Expo Go app

## Project Structure

```
intellia/
├── App.tsx                 # Main app entry
├── src/
│   ├── components/         # Reusable UI components
│   ├── constants/          # Colors, typography, spacing
│   ├── navigation/         # Navigation configuration
│   ├── screens/            # Screen components
│   ├── services/           # API services
│   └── storage/            # Local storage utilities
├── backend/
│   ├── server.js           # Express server
│   └── package.json        # Backend dependencies
└── assets/                 # App assets
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | Health check |
| POST | /api/ai/process | Process text with AI |
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create a task |
| GET | /api/events | Get all events |
| POST | /api/events | Create an event |

## License

MIT License
