Request Pipeline System

A TypeScript + Node.js project that demonstrates a real-world Request Processing Pipeline using the Chain of Responsibility design pattern.

🚀 Features
🔐 Authentication check
👤 Role-based access control (ADMIN / USER)
🚦 Rate limiting simulation
📝 Logging handler
🌐 Frontend + Backend integration
⚡ Real-time API request processing
🧩 Modular and scalable design
🛠️ Tech Stack
TypeScript
Node.js
Express.js
HTML, CSS, JavaScript (Frontend)
Fetch API
🧠 How It Works

Every request passes through a chain of handlers:

Frontend → Backend → AuthHandler → RoleHandler → RateLimitHandler → LoggingHandler → Response

Each handler either:

✔ allows request to move forward
❌ blocks the request
📌 modifies / logs data
📦 Project Structure
request-pipeline/
│
├── backend/
│   ├── handlers/
│   ├── core/
│   ├── chain/
│   └── app.ts
│
├── frontend/
│   ├── index.html
│   ├── app.ts
│   └── style.css
│
└── README.md
🚀 How to Run
1️⃣ Backend
cd backend
npm install
npx tsc
node dist/app.js
2️⃣ Frontend
Open index.html in browser
OR
Use Live Server in VS Code
🧪 API Endpoint
POST /api/request
Example Request:
{
  "user": "Charvi",
  "authenticated": true,
  "role": "ADMIN",
  "requestCount": 2,
  "payload": {}
}
📊 Learning Outcomes
Understanding Chain of Responsibility pattern
Backend request pipeline design
Input validation techniques
Frontend-backend communication
Modular architecture in TypeScript
⚡ Future Improvements
JWT Authentication
Database logging (MongoDB / PostgreSQL)
Real rate limiting per IP
Dashboard for request monitoring
Deployment on cloud
