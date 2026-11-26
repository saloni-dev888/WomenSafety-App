# NariRaksha AI

Independent extraction of the Women Safety functionality from the supplied KavachAI source archive.

## Included
- Women Safety dashboard and SOS workflow
- GPS/geolocation hook
- Push-to-talk Voice SOS using the Web Speech API
- Emergency contacts management
- SOS history and resolution
- TextBee SMS and EmailJS notification code
- Socket.IO server/client integration
- Authentication and shared account infrastructure
- SOSAlert, User, and linked Emergency models

The `Emergency` model is retained because `SOSAlert` links to it. The `User` model is retained intact because authentication and emergency-contact storage depend on it. These shared models still contain some original KavachAI fields for compatibility; they have not been destructively rewritten.

## Requirements
- Node.js 18+
- MongoDB
- npm

## Backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and configure `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRE`, and `CLIENT_URL`.

```bash
npm run dev
```
Backend default: `http://localhost:5000`

## Frontend
In a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Frontend default: `http://localhost:5173`

## Integrations
- SMS requires a valid `TEXTBEE_API_KEY`.
- Email alerts require EmailJS service, template, and public key settings.
- Voice recognition requires browser support and microphone permission; use localhost or HTTPS.
- GPS permission is required for location capture.
- Socket.IO event structure from the original module is retained.

## Extraction notes
This is Phase 1 extraction, not a claim that every integration has been tested with live credentials or a running MongoDB instance. The original KavachAI ZIP was not modified. Unrelated ambulance, helmet, and hospital UI/API modules and the helmet AI service are not included. Shared Women Safety dependencies are retained.
