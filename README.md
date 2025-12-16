Structure:
- server/  -> Node/Express backend
- client/  -> React frontend

Quick start:
1. Make sure MongoDB is running (Windows: `net start MongoDB`) or start `mongod`.
2. Backend:
   cd server
   copy .env.example .env
   npm install
   npm run dev
3. Frontend:
   cd client
   npm install
   npm start

Frontend expects backend at http://localhost:5000.

