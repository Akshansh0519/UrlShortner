# 🔗 LinkForge

LinkForge is a lightweight, high-performance URL shortener API built using **Node.js**, **Express**, and **MongoDB / Mongoose**. It automatically generates unique short IDs, performs high-speed redirects, and logs granular click analytics including visit timestamps.

---

## 🚀 Features

- **Unique ID Generation:** Uses the secure, URL-friendly `nanoid` library to produce short, highly-random IDs.
- **Granular Analytics:** Tracks every single redirect event with exact millisecond-accurate timestamps in the database.
- **Auto-Redirect:** Direct browser redirects on visiting `/:shortId`.
- **Development-Ready:** Pre-configured with `nodemon` for auto-restarting and `dotenv` for secure environment variable management.

---

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (via Mongoose ODM)
- **ID Generator:** Nanoid (v5)
- **Dev Tools:** Nodemon, Dotenv

---

## 📦 Installation & Setup

1. **Clone the Repository:**
   ```bash
   git clone <your-repository-url>
   cd "Linkforge Mine"
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory and add your MongoDB Atlas credentials:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   ```

4. **Start the Application:**
   * **For Development (with Auto-Restart):**
     ```bash
     npm run dev
     ```
   * **For Production:**
     ```bash
     npm start
     ```

---

## 🔌 API Documentation

### 1. Generate Short URL
Creates a shortened identifier for a given destination URL.

- **Endpoint:** `POST /url`
- **Content-Type:** `application/json`
- **Request Body:**
  ```json
  {
    "url": "https://youtube.com/"
  }
  ```
- **Success Response (200 OK):**
  ```json
  {
    "id": "xY8zT9aB",
    "msg": "Short URL generated successfully"
  }
  ```

---

### 2. URL Redirection
Accessing this endpoint increments the visit history counter and immediately redirects the user to the destination.

- **Endpoint:** `GET /:shortId`
- **Example:** `GET http://localhost:5000/xY8zT9aB`
- **Action:** Redirects browser to `https://youtube.com/` and records the visit timestamp.

---

### 3. Fetch Click Analytics
Retrieve detailed analytical data for a generated short ID.

- **Endpoint:** `GET /url/analytics/:shortId`
- **Example:** `GET http://localhost:5000/url/analytics/xY8zT9aB`
- **Success Response (200 OK):**
  ```json
  {
    "totalClicks": 3,
    "analytics": [
      {
        "_id": "6650b86a87754b2d185e783a",
        "timestamps": 1779633842105
      },
      {
        "_id": "6650b87c87754b2d185e7845",
        "timestamps": 1779633860012
      }
    ]
  }
  ```

---

## 🔒 Security Warning

> [!WARNING]
> Do **not** commit your `.env` file to Github or any public version control. It contains sensitive database credentials. The `.gitignore` has been pre-configured to automatically protect you from pushing it.
