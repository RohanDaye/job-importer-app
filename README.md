# 📥 Scalable Job Importer System

This is a scalable system for importing job listings from external APIs, processing them using a queue-based architecture, and tracking detailed logs of each import. It includes a full-featured **backend API** and a **Next.js frontend dashboard** to monitor import activity.

---

## 🚀 Features

- 🔄 Queue-based job processing using BullMQ (Redis)
- 📥 Manual and automated job fetching support
- 📦 MongoDB storage for jobs and import logs
- 📊 Frontend dashboard to monitor import history
- 🧩 Modular architecture (server, worker, manual runner)
- 📚 Import logs include new, updated, and failed job counts

---

## 🗂️ Backend Overview

### `index.js`
- Starts Express server and sets up routes:
  - `POST /import` – Accepts a job list and pushes it to the queue
  - `GET /history` – Returns a history of import logs

### `queues/worker.js`
- Runs a BullMQ worker to process job imports from the queue
- For each job batch:
  - Detects duplicates using the job `link`
  - Saves new jobs, updates existing ones
  - Logs import results (new/updated/failed)

### `manualRun.js`
- Fetches jobs from external sources (RSS, ATOM, API)
- Sends them to the `/import` endpoint for queueing
- Simulates a cron-based automatic import

---

## ⚙️ Backend Setup

### 1. Clone the repo and go to backend folder

```bash
git clone https://github.com/your-username/job-importer-app.git
cd job-importer-app/server
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup `.env`

Create a `.env` file inside `server/`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/job_importer
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
REDIS_USER=
REDIS_PASSWORD=
```

> Make sure MongoDB and Redis are installed and running locally.

### 4. Run the server

```bash
node index.js
```

### 5. Run the worker

```bash
node queues/worker.js
```

### 6. Optionally trigger manual import

```bash
node manualRun.js
```

---

## 🎨 Frontend Setup

### 1. Go to frontend folder

```bash
cd ../client
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start frontend

```bash
npm run dev
```

Then open your browser at: [http://localhost:3000](http://localhost:3000)

### Pages:

- `/` – Welcome screen
- `/history` – Displays import logs with job stats

---

## 🧪 Testing the System

1. Make sure MongoDB and Redis are running.
2. Start the backend:
   - `node index.js`
   - `node queues/worker.js`
3. Trigger job import using:
   - `node manualRun.js` (for test feeds)
   - or send a request to `/import` manually.

### Sample API Test

**POST** `http://localhost:5000/import`

```json
{
  "jobs": [
    { "title": "Node.js Developer", "link": "https://example.com/job/1" },
    { "title": "React Developer", "link": "https://example.com/job/2" }
  ],
  "fileName": "import-manual-test"
}
```

---

## 📘 API Endpoints

| Method | Endpoint   | Description                     |
|--------|------------|---------------------------------|
| POST   | `/import`  | Submit new job batch for queue  |
| GET    | `/history` | Get list of past import logs    |

---

## 🛠 Technologies Used

- **Backend**: Node.js, Express.js
- **Queue**: BullMQ (Redis)
- **Database**: MongoDB (via Mongoose)
- **Frontend**: Next.js (React)

---

## 📌 Assumptions

- Each job has a unique `link` (or ID) to check for duplicates
- Redis uses `noeviction` to ensure queue reliability
- `manualRun.js` can be automated via cron (not yet implemented)

---

## 🔧 Future Improvements

- Automate `manualRun.js` with cron job
- Add authentication to admin dashboard
- Export logs as CSV/Excel
- Add pagination & filters to history UI
- Add Docker support for containerization


---

## 👨‍💻 Author

**Rohan Daye**  
📧 rohan.d.daye@gmail.com 

---

## ✅ Submission Notes

This repository includes:

- ✅ Clean folder separation (`client/`, `server/`)
- ✅ Queue-based job processing (`BullMQ`)
- ✅ Frontend admin panel (`/history`)
- ✅ Manual runner for imports
- ✅ Sample API and usage instructions


