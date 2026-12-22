# College Management System (MERN)

Idhu pudhusa, full project. Existing project onnum thevai illa.

college-mern/
  server/  -> backend
  client/  -> frontend

## Thevaiyaanadhu (oru thadava install)
1. Node.js (https://nodejs.org -> LTS download)
2. VS Code
3. MongoDB: easy-ah MongoDB Atlas free account (https://www.mongodb.com/atlas) -> cluster create -> "Connect" -> connection string copy

## Step 1: Backend
Terminal: cd server
  npm install
  copy .env.example -> .env   (Windows: copy .env.example .env)
.env open panni:
  MONGO_URI = un Atlas connection string (password-ah correct-ah podu)
  JWT_SECRET = idhu generate pannu:
    node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
Run:
  npm run dev
"MongoDB connected" vandha OK.

## Step 2: Admin create (server folder-la)
  node createAdmin.js "Admin" admin@college.com Admin@123

## Step 3: Frontend (pudhu terminal)
  cd client
  npm install
  npm run dev
Browser: http://localhost:5173

## Step 4: Test
- Register -> staff user. Students/Parents add+edit mattum, delete illa.
- Admin login -> ellathukkum delete irukkum.
