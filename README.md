# 🏥 Secure Healthcare Portal

A passwordless healthcare portal using **WebAuthn (FIDO2)** for biometric authentication.

## 👨‍🎓 Project Details

- **Student:** W.N.S Weerakkodi
- **Registration:** SBUC/BSC/CY/SL/23/SITC/0000134
- **Course:** IT 3306/CS 3306 - Individual Project
- **Institution:** Science and Information Technology City Campus

## 🎯 Features

- ✅ **Passwordless Authentication** using WebAuthn
- 🔐 **Biometric Login** (Fingerprint/FaceID/Windows Hello)
- 🏥 **Patient Dashboard** with medical records
- 🔒 **JWT-based Session Management**
- 📱 **Responsive Design** (Desktop & Mobile)
- 🛡️ **Protection against** phishing, credential stuffing

## 🛠️ Technology Stack

### Backend
- Node.js + Express.js
- PostgreSQL Database
- @simplewebauthn/server (WebAuthn)
- JWT (jsonwebtoken)

### Frontend
- React.js 18
- @simplewebauthn/browser
- React Router DOM
- Axios

## 📁 Project Structure
```
healthcare-portal/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── .env
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── services/
    │   └── App.js
    └── package.json
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v18+)
- PostgreSQL (v12+)
- Modern browser with WebAuthn support

### Backend Setup
```bash
cd backend
npm install
# Create .env file and configure database
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

### Database Setup
```sql
CREATE DATABASE healthcare_db;
-- Run database setup script
```

## 📊 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register-options` | Get registration challenge |
| POST | `/api/auth/register-verify` | Complete registration |
| POST | `/api/auth/login-options` | Get login challenge |
| POST | `/api/auth/login-verify` | Complete login |
| GET | `/api/patient/profile` | Get patient profile |
| GET | `/api/patient/records` | Get medical records |

## 🔒 Security Features

- No passwords stored or transmitted
- Biometric data never leaves device
- Phishing-resistant (origin-bound credentials)
- JWT tokens with 15-minute expiration
- SQL injection prevention
- HTTPS required in production

## 📸 Screenshots

*(Add screenshots here)*

## 🎓 Academic Compliance

This project fulfills the requirements for:
- UC-01: User Registration via WebAuthn
- UC-02: Secure Login via WebAuthn
- All functional and non-functional requirements

## 📄 License

Educational Project - MIT License

## 👨‍💻 Author

**W.N.S Weerakkodi**
- Project Supervisor: Iman Weerasekara (Software Engineer, Orit Apparel Lanka)

---

**Submission Date:** January 31, 2026