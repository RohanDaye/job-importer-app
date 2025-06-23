# 🏗️ System Architecture - Scalable Job Importer

This document outlines the architecture and design decisions behind the **Job Importer System**, which pulls job listings from external APIs/feeds, processes them via queues, stores them in MongoDB, and provides a dashboard to track import history.

---

## 🔧 Overview

The system is divided into **two main parts**:

- **Backend (Node.js + MongoDB + BullMQ)**  
  Responsible for handling API requests, importing job data, queue processing, and storing job and import logs.

- **Frontend (Next.js)**  
  A simple UI for monitoring the history of job imports.

---

## 🗂️ Components Breakdown

### 1. `index.js` – API Server
- Uses Express to expose routes like:
  - `POST /import`: Accepts job data from the client or external service and queues it.
  - `GET /history`: Fetches logs of previous import runs.
- Connects to MongoDB via `mongoose`.
- Lightweight and stateless.

---

### 2. `worker.js` – Queue Processor
- Runs in a separate process.
- Uses **BullMQ** (Redis-based) to consume jobs from the `job-queue`.
- For each job:
  - Tries to insert new job entries (`Job` model).
  - If a job exists (by unique key like `link`), updates it.
  - Logs success, updates, and failures to `ImportLog`.

### 3. `manualRun.js` – Manual Import Trigger
- Simulates fetching job feeds from an external source.
- Sends a POST request to `/import` with mocked job data.
- Can be scheduled via **cron** or run manually for testing.

---

### 4. `MongoDB` – Data Storage
- Two collections:
  - `jobs`: Stores job data (`raw`).
  - `importlogs`: Stores each import run’s metadata (new, updated, failed counts).
- Unique indexes ensure no duplicate job entries (e.g., `link` or `jobId`).

---

### 5. `Redis + BullMQ` – Queue Engine
- Ensures jobs are processed asynchronously, one at a time or in batches.
- Scalable horizontally (add more workers).
- Handles retries, job locking, and error events.

---

## 📊 Frontend (Next.js)

### Pages
- `/`: Home screen
- `/history`: Displays list of previous import runs using data from `GET /history`.

### Key Components
- `ImportTable.js`: Displays logs (date, filename, new/updated/failed).
- `services/api.js`: Handles API calls to the backend.

---

## ⚙️ Data Flow

```text
[manualRun.js OR POST /import]
           ↓
    [Express API Server]
           ↓
     [BullMQ Redis Queue]
           ↓
     [worker.js Listener]
           ↓
    [MongoDB - Jobs + Logs]
           ↓
       [Frontend: /history]
