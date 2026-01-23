# Intellia - AI-Powered Personal Productivity App

<div align="center">

![Intellia Logo](./assets/logo.png)

**A Full-Stack Mobile Application for AI-Enhanced Productivity Management**

[![React Native](https://img.shields.io/badge/React%20Native-0.81.5-blue.svg)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-~54.0-black.svg)](https://expo.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-8.0-green.svg)](https://www.mongodb.com/)

</div>

---

## 📋 Table of Contents
- [Project Overview](#-project-overview)
- [Problem Statement](#-problem-statement)
- [Tech Stack](#-tech-stack)
- [Features](#-features)
- [Architecture](#-architecture)
- [Installation & Setup](#-installation--setup)
- [API Documentation](#-api-documentation)
- [Database Schema](#-database-schema)
- [Screenshots](#-screenshots)
- [Demo Video](#-demo-video)
- [Future Enhancements](#-future-enhancements)

---

## 📖 Project Overview

**Intellia** is a comprehensive full-stack mobile productivity application that combines task management, calendar planning, reminders, secure password storage, and AI-powered text assistance into a single, unified platform. Built with React Native and Node.js, it demonstrates modern mobile development practices with real-world backend integration.

### Key Highlights
- ✅ **Full-Stack Architecture**: React Native frontend + Node.js backend + MongoDB database
- 🤖 **AI Integration**: Powered by Perplexity AI API for intelligent text processing
- 🔐 **Security**: JWT authentication, encrypted password vault with biometric access
- 📱 **Cross-Platform**: Works on both iOS and Android devices
- 🎨 **Modern UI/UX**: Clean, gradient-based design with intuitive navigation

---

## 🎯 Problem Statement

Modern users juggle multiple productivity tools daily - separate apps for tasks, calendars, notes, password management, and AI assistance. This fragmentation leads to:
- Context switching between multiple applications
- Data scattered across different platforms
- Inconsistent user experiences
- Increased cognitive load

**Intellia solves this by providing:**
- A unified platform for all productivity needs
- Seamless integration between features
- AI-powered assistance for text-based tasks
- Secure, centralized data management
- Consistent, intuitive user experience across all features

---

## 🛠 Tech Stack

### **Frontend (Mobile App)**
| Technology | Version | Purpose |
|------------|---------|---------|
| React Native | 0.81.5 | Cross-platform mobile framework |
| Expo | ~54.0 | Development and build toolchain |
| TypeScript | ~5.9.2 | Type-safe development |
| React Navigation | ^7.1.28 | Navigation management |
| AsyncStorage | ^2.2.0 | Local data persistence |
| Expo SecureStore | ^15.0.8 | Encrypted storage for passwords |
| Expo Local Authentication | ^17.0.8 | Biometric authentication |
| Axios | ^1.13.2 | HTTP client for API calls |
| React Native Calendars | ^1.1313.0 | Calendar UI components |
| Expo Linear Gradient | ~15.0.8 | Beautiful gradient designs |

### **Backend (Server)**
| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | 18+ | Server runtime |
| Express | ^4.18.2 | Web framework |
| MongoDB | 8.0+ | NoSQL database |
| Mongoose | ^8.0.3 | MongoDB ODM |
| JWT | ^9.0.2 | Authentication tokens |
| bcryptjs | ^2.4.3 | Password hashing |
| OpenAI SDK | ^4.104.0 | AI API integration (Perplexity) |
| CORS | ^2.8.5 | Cross-origin resource sharing |

### **AI Service**
- **Perplexity AI**: Natural language processing for text understanding, rephrasing, translation, and simplification

---

## ✨ Features

### 🤖 **AI Assist**
- **Text Understanding**: Get explanations of complex text in simple terms
- **Rephrasing**: Convert text to professional or alternative phrasing
- **Translation**: Translate between English and Hindi (extensible to more languages)
- **Simplification**: Break down complex content into easy-to-understand language
- **Chat Interface**: Natural conversation-style interaction with AI
- **Action Modes**: Quick-access buttons for different AI operations

### ✅ **Task Management**
- **CRUD Operations**: Create, read, update, and delete tasks
- **Priority Levels**: Low, Medium, High priority classification
- **Status Tracking**: To Do, In Progress, Done status workflow
- **Due Dates**: Set and track task deadlines
- **Filtering**: Filter tasks by status and priority
- **Persistent Storage**: Backend database storage with user authentication
- **Real-time Sync**: Changes reflected immediately across devices

### 📅 **Calendar**
- **Interactive Calendar**: Visual calendar with date selection
- **Event Management**: Create, edit, and delete events
- **Time Slots**: Set specific start and end times
- **Color Coding**: Visual categorization of events
- **Day/Week/Month Views**: Multiple viewing perspectives
- **Event Details**: Comprehensive event information display
- **Database Integration**: Server-side event storage

### ⏰ **Reminders**
- **Time-Based Reminders**: Set specific date and time alerts
- **Repeat Options**: Daily, Weekly, Monthly recurrence patterns
- **Completion Tracking**: Mark reminders as done
- **Notification Support**: Push notifications (with proper setup)
- **User-Specific**: Personalized reminders per user account
- **CRUD Operations**: Full management capabilities

### 🔐 **Secure Vault**
- **Password Management**: Store login credentials securely
- **Encryption**: Client-side encryption using Expo SecureStore
- **Biometric Authentication**: Fingerprint/Face ID protection
- **Categories**: Organize by Apps, Websites, Notes
- **Password Generator**: Create strong, random passwords
- **Secure Display**: Hidden passwords with reveal option
- **Offline Access**: Works without internet connection

### 👤 **User Authentication**
- **Registration**: Create new user accounts
- **Login**: Secure JWT-based authentication
- **Session Management**: Persistent login sessions
- **Password Security**: bcrypt hashing for passwords
- **Protected Routes**: API endpoints secured with JWT middleware

---

## 🏗 Architecture

### **System Architecture**

```
┌─────────────────────────────────────────────────────────────┐
│                     Mobile Application                       │
│                    (React Native + Expo)                     │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │   Auth   │  │  Tasks   │  │ Calendar │  │ AI Assist│   │
│  │  Screen  │  │  Screen  │  │  Screen  │  │  Screen  │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                 │
│  │Reminders │  │  Vault   │  │ Profile  │                 │
│  │  Screen  │  │  Screen  │  │  Screen  │                 │
│  └──────────┘  └──────────┘  └──────────┘                 │
├─────────────────────────────────────────────────────────────┤
│               Navigation Layer (React Navigation)            │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────────┐  ┌──────────────────────────────┐   │
│  │  Local Storage   │  │      HTTP Client (Axios)     │   │
│  │  (AsyncStorage,  │  │   API Services Layer         │   │
│  │   SecureStore)   │  │                              │   │
│  └──────────────────┘  └──────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ REST API (HTTPS)
                              │
┌─────────────────────────────────────────────────────────────┐
│                    Backend Server (Node.js)                  │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │    Auth      │  │   Tasks API  │  │  Events API  │     │
│  │  Middleware  │  │   Endpoints  │  │  Endpoints   │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│  ┌──────────────┐  ┌──────────────┐                       │
│  │ Reminders API│  │   AI Service │                       │
│  │  Endpoints   │  │   Integration│                       │
│  └──────────────┘  └──────────────┘                       │
├─────────────────────────────────────────────────────────────┤
│                  MongoDB Database (Mongoose)                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │  Users   │  │  Tasks   │  │  Events  │  │Reminders │  │
│  │Collection│  │Collection│  │Collection│  │Collection│  │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ AI API Calls
                              │
┌─────────────────────────────────────────────────────────────┐
│                     Perplexity AI Service                    │
│                  (Natural Language Processing)               │
└─────────────────────────────────────────────────────────────┘
```

### **Data Flow**
1. **User Authentication**: User logs in → JWT token issued → Token stored locally → Used for API calls
2. **Task/Event/Reminder Operations**: User action → API request with JWT → Backend validates → Database operation → Response to client
3. **AI Processing**: User submits text → Backend receives → Perplexity API call → AI response → Displayed to user
4. **Vault Operations**: Local encryption/decryption → Biometric verification → SecureStore operations

---

## 🚀 Installation & Setup

### **Prerequisites**
- Node.js 18 or higher
- npm or yarn package manager
- MongoDB (local or Atlas cloud)
- Expo Go app on your mobile device (iOS/Android)
- Perplexity AI API key ([Get one here](https://docs.perplexity.ai/))

### **Step 1: Clone the Repository**
```bash
git clone https://github.com/VinayakPaka/Intellia
cd intellia
```

### **Step 2: Install Frontend Dependencies**
```bash
npm install
```

### **Step 3: Install Backend Dependencies**
```bash
cd backend
npm install
cd ..
```

### **Step 4: Configure Environment Variables**
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` with your configuration:
```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/intellia
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/intellia

# Perplexity AI API Key
PERPLEXITY_API_KEY=your_actual_api_key_here

# JWT Secret (change in production)
JWT_SECRET=your_secure_random_string_here

# Server Port
PORT=3000
```

### **Step 5: Configure API URL (For Android)**
Edit `src/config/api.ts` and replace the IP address with your computer's local IP:
```typescript
export const API_URL = Platform.OS === 'android'
    ? 'http://YOUR_LOCAL_IP:3000/api'  // e.g., 'http://192.168.1.100:3000/api'
    : 'http://localhost:3000/api';
```

To find your local IP:
- **Windows**: `ipconfig` (look for IPv4 Address)
- **Mac/Linux**: `ifconfig` or `ip addr`

### **Step 6: Start MongoDB**
```bash
# If using local MongoDB
mongod

# If using MongoDB Atlas, skip this step
```

### **Step 7: Start the Backend Server**
```bash
cd backend
npm start
```

You should see:
```
✅ Connected to MongoDB
🚀 Intellia Backend running on http://0.0.0.0:3000
📡 API: http://localhost:3000/api
```

### **Step 8: Start the Mobile App**
Open a new terminal:
```bash
npx expo start
```

### **Step 9: Run on Your Device**
1. Open Expo Go app on your phone
2. Scan the QR code from the terminal
3. App will load on your device

**Troubleshooting:**
- Ensure your phone and computer are on the same WiFi network
- Check firewall settings allow connections on port 3000
- Verify MongoDB is running
- Check backend logs for any errors

---

## 📡 API Documentation

### **Base URL**
```
http://localhost:3000/api
```

### **Authentication Endpoints**

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}

Response: 201 Created
{
  "message": "User registered successfully",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}

Response: 200 OK
{
  "message": "Login successful",
  "user": { "id": "...", "name": "...", "email": "..." },
  "token": "..."
}
```

#### Get Current User
```http
GET /auth/me
Authorization: Bearer <token>

Response: 200 OK
{
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### **Tasks Endpoints**

#### Get All Tasks
```http
GET /tasks
Authorization: Bearer <token>

Response: 200 OK
[
  {
    "_id": "...",
    "title": "Complete project",
    "description": "Finish the mobile app",
    "priority": "high",
    "status": "in-progress",
    "dueDate": "2024-01-25T00:00:00.000Z",
    "userId": "...",
    "createdAt": "...",
    "updatedAt": "..."
  }
]
```

#### Create Task
```http
POST /tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "New Task",
  "description": "Task description",
  "priority": "medium",
  "status": "todo",
  "dueDate": "2024-01-30"
}

Response: 201 Created
```

#### Update Task
```http
PUT /tasks/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "done"
}

Response: 200 OK
```

#### Delete Task
```http
DELETE /tasks/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Task deleted"
}
```

### **Events Endpoints**

#### Get All Events
```http
GET /events
Authorization: Bearer <token>

Response: 200 OK
[
  {
    "_id": "...",
    "title": "Team Meeting",
    "description": "Weekly sync",
    "date": "2024-01-25",
    "startTime": "10:00",
    "endTime": "11:00",
    "color": "#6366F1",
    "userId": "..."
  }
]
```

#### Create Event
```http
POST /events
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Event Title",
  "description": "Event details",
  "date": "2024-01-25",
  "startTime": "14:00",
  "endTime": "15:00",
  "color": "#8B5CF6"
}

Response: 201 Created
```

#### Update Event
```http
PUT /events/:id
Authorization: Bearer <token>

Response: 200 OK
```

#### Delete Event
```http
DELETE /events/:id
Authorization: Bearer <token>

Response: 200 OK
```

### **Reminders Endpoints**

#### Get All Reminders
```http
GET /reminders
Authorization: Bearer <token>

Response: 200 OK
```

#### Create Reminder
```http
POST /reminders
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Reminder title",
  "description": "Details",
  "date": "2024-01-25",
  "time": "09:00",
  "repeat": "daily"
}

Response: 201 Created
```

#### Update/Delete Reminder
```http
PUT /reminders/:id
DELETE /reminders/:id
Authorization: Bearer <token>
```

### **AI Endpoints**

#### Process Text with AI
```http
POST /ai/process
Content-Type: application/json

{
  "text": "Your text here",
  "action": "meaning"
}

Actions: "meaning", "rephrase", "translate", "simplify"

Response: 200 OK
{
  "success": true,
  "result": "AI-generated response"
}
```

### **Health Check**
```http
GET /health

Response: 200 OK
{
  "status": "ok",
  "message": "Intellia Backend is running",
  "mongodb": true
}
```

---

## 🗄 Database Schema

### **Users Collection**
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique, indexed),
  password: String (bcrypt hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### **Tasks Collection**
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: 'User'),
  title: String (required),
  description: String,
  priority: String (enum: ['low', 'medium', 'high']),
  status: String (enum: ['todo', 'in-progress', 'done']),
  dueDate: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### **Events Collection**
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: 'User'),
  title: String (required),
  description: String,
  date: String (required, format: YYYY-MM-DD),
  startTime: String,
  endTime: String,
  color: String (hex color code),
  createdAt: Date
}
```

### **Reminders Collection**
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: 'User'),
  title: String (required),
  description: String,
  date: String (required),
  time: String,
  repeat: String (enum: ['none', 'daily', 'weekly', 'monthly']),
  completed: Boolean (default: false),
  createdAt: Date
}
```

---

## 📱 Screenshots

*(Screenshots will be added in the demo video)*

Key screens showcased:
- Login/Register screens with logo
- AI Assist with chat interface
- Tasks screen with priority filters
- Calendar with events
- Reminders with repeat options
- Secure Vault with biometric lock
- Profile screen

---

## 🎥 Demo Video

**Demo Video Link**: [Will be uploaded separately - 5-10 minutes]

**Video Contents**:
1. App walkthrough and UI tour
2. User registration and login
3. AI Assist functionality (all 4 modes)
4. Task management (CRUD operations)
5. Calendar event creation and management
6. Reminders with repeat functionality
7. Secure Vault with biometric authentication
8. Backend API demonstration
9. Database operations showcase
10. Code structure overview

---

## 🔮 Future Enhancements

### Planned Features
- [ ] **Cloud Sync**: Real-time data synchronization across devices
- [ ] **Collaborative Tasks**: Share tasks and events with other users
- [ ] **Advanced Analytics**: Productivity insights and statistics
- [ ] **Voice Commands**: Voice input for AI and task creation
- [ ] **Smart Suggestions**: AI-powered task prioritization
- [ ] **Dark Mode**: Complete dark theme support
- [ ] **Offline Mode**: Full offline functionality with sync
- [ ] **Widget Support**: Home screen widgets for quick access
- [ ] **Export/Import**: Data backup and restore
- [ ] **Multi-language**: Support for more languages in AI translation

### Technical Improvements
- [ ] Unit and integration tests
- [ ] CI/CD pipeline
- [ ] Performance optimization
- [ ] Enhanced error handling
- [ ] Rate limiting on API
- [ ] WebSocket for real-time updates
- [ ] Redis caching layer
- [ ] Docker containerization

---

## 👨‍💻 Project Structure

```
intellia/
├── assets/                    # App assets
│   ├── logo.png              # App logo (newly created)
│   ├── logo.svg              # Vector logo
│   ├── icon.png              # App icon
│   ├── splash-icon.png       # Splash screen
│   └── ...
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   └── ...
│   ├── constants/            # App constants
│   │   ├── colors.ts
│   │   ├── spacing.ts
│   │   └── typography.ts
│   ├── context/              # React Context
│   │   └── AuthContext.tsx  # Authentication state
│   ├── navigation/           # Navigation setup
│   │   ├── AppNavigator.tsx
│   │   ├── TabNavigator.tsx
│   │   └── types.ts
│   ├── screens/              # Screen components
│   │   ├── AuthScreens.tsx
│   │   ├── TasksScreen.tsx
│   │   ├── CalendarScreen.tsx
│   │   ├── RemindersScreen.tsx
│   │   ├── AIAssistScreen.tsx
│   │   ├── VaultScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── services/             # API services
│   │   └── aiService.ts
│   ├── storage/              # Local storage utilities
│   │   ├── taskStorage.ts
│   │   ├── eventStorage.ts
│   │   ├── reminderStorage.ts
│   │   └── vaultStorage.ts
│   └── config/
│       └── api.ts            # API configuration
├── backend/
│   ├── models/               # Mongoose models
│   │   ├── User.js
│   │   ├── Task.js
│   │   ├── Event.js
│   │   ├── Reminder.js
│   │   └── index.js
│   ├── middleware/
│   │   └── auth.js          # JWT authentication
│   ├── server.js            # Express server
│   ├── .env.example         # Environment template
│   └── package.json
├── App.tsx                   # App entry point
├── index.ts                  # Expo entry
├── app.json                  # Expo configuration
├── package.json              # Dependencies
├── tsconfig.json            # TypeScript config
└── README.md                 # This file
```

---

## 🧪 Testing the Application

### Backend Health Check
```bash
curl http://localhost:3000/api/health
```

### Test User Registration
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com","password":"test123"}'
```

### Test AI Processing
```bash
curl -X POST http://localhost:3000/api/ai/process \
  -H "Content-Type: application/json" \
  -d '{"text":"Hello world","action":"rephrase"}'
```

---

## 📝 Development Notes

### Code Quality
- **TypeScript**: Full type safety on frontend
- **ESLint**: Code linting standards
- **Component Architecture**: Reusable, modular components
- **Clean Code**: Consistent naming and structure

### Security Measures
- JWT token authentication
- Password hashing with bcrypt
- Environment variable protection
- Secure local storage encryption
- Biometric authentication for vault

### Performance
- Optimized re-renders with React hooks
- Efficient list rendering
- Image optimization
- Lazy loading where applicable

---

## 🤝 Contributing

This is a course project, but suggestions are welcome!

---

## 📄 License

MIT License - Feel free to use this project for learning purposes.



## 🙏 Acknowledgments

- React Native and Expo teams for excellent frameworks
- Perplexity AI for powerful AI capabilities
- MongoDB for reliable database solutions
- Course instructors and peers for guidance

---

## 📞 Support

For issues or questions:
1. Check the troubleshooting section in setup
2. Review API documentation
3. Check backend logs for errors
4. Ensure all dependencies are installed correctly

---

**Built with ❤️ for React Native Mobile App Development Course**


