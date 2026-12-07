# JYOTI ENTERPRISES — Backend API

Standalone, production-ready Node.js / Express / MongoDB backend for the **JYOTI ENTERPRISES** business website. Built with MVC architecture, `express-validator` input validation, NoSQL injection sanitization, CORS protection, rate limiting, and centralized error handling.

---

## Tech Stack

- **Runtime:** Node.js (>= 18)
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Validation & Sanitization:** `express-validator`, custom recursive NoSQL/prototype-pollution sanitizer
- **Security:** `helmet`, `cors`, `express-rate-limit`, strict 10KB JSON payload cap
- **Configuration:** `dotenv`

---

## Folder Structure

```text
backend/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── contactController.js
│   │   └── enquiryController.js
│   ├── middleware/
│   │   ├── errorMiddleware.js
│   │   ├── rateLimitMiddleware.js
│   │   └── sanitizeMiddleware.js
│   ├── models/
│   │   ├── Contact.js
│   │   └── Enquiry.js
│   ├── routes/
│   │   ├── contactRoutes.js
│   │   └── enquiryRoutes.js
│   ├── app.js
│   └── server.js
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## Environment Variables

Configure these in `backend/.env` locally or in Render's **Environment** settings in production:

| Variable | Description | Example |
|---|---|---|
| `NODE_ENV` | Runtime mode (`development` or `production`) | `production` |
| `MONGO_URI` | MongoDB Atlas connection string | `mongodb+srv://<user>:<password>@cluster.mongodb.net/jyoti_enterprises` |
| `PORT` | HTTP port (Render sets this automatically) | `5000` |
| `FRONTEND_URL` | Allowed React frontend origin(s), comma-separated | `https://jyoti-enterprises.vercel.app` |
| `EMAIL_USER` | Gmail SMTP sender address | `cp94150@gmail.com` |
| `EMAIL_PASS` | 16-char Gmail App Password (not regular password) | `abcd efgh ijkl mnop` |
| `WHATSAPP_ACCESS_TOKEN` | Meta WhatsApp Business Cloud API token (optional) | `EAAG...` |
| `WHATSAPP_PHONE_NUMBER_ID` | Meta WhatsApp Phone Number ID (optional) | `123456789012345` |

---

## Local Development

```bash
cd backend
npm install
cp .env.example .env
# Fill in MONGO_URI and FRONTEND_URL in .env
npm run dev
```

---

## API Documentation

Base URL (local): `http://localhost:5000`

### 1. Health Check

- **Endpoint:** `GET /health`
- **Description:** Verifies that the API server is running (used by Render health checks).

**Response (`200 OK`):**

```json
{
  "success": true,
  "message": "JYOTI ENTERPRISES API is running"
}
```

---

### 2. Submit Contact Form

- **Endpoint:** `POST /api/contact`
- **Content-Type:** `application/json`
- **Rate Limit:** 10 requests per 15 minutes per IP

**Request Body:**

| Field | Type | Required | Constraints |
|---|---|---|---|
| `name` | string | Yes | 2–100 characters |
| `email` | string | Yes | Valid email address, max 150 characters |
| `phone` | string | Yes | 7–20 characters (`+`, digits, spaces, `-`, `()`) |
| `subject` | string | Yes | 2–200 characters |
| `message` | string | Yes | 5–2000 characters |

**Example Request:**

```json
{
  "name": "Rahul Sharma",
  "email": "rahul.sharma@example.com",
  "phone": "+91 9876543210",
  "subject": "Bulk Supply Partnership",
  "message": "Please share your product catalog and wholesale pricing details."
}
```

**Success Response (`201 Created`):**

```json
{
  "success": true,
  "message": "Your contact message has been submitted successfully",
  "data": {
    "id": "674c1234abcd5678ef901234",
    "createdAt": "2026-12-01T10:00:00.000Z"
  }
}
```

---

### 3. Submit Product Enquiry

- **Endpoint:** `POST /api/enquiries`
- **Content-Type:** `application/json`
- **Rate Limit:** 10 requests per 15 minutes per IP

**Request Body:**

| Field | Type | Required | Constraints |
|---|---|---|---|
| `customerName` | string | Yes | 2–100 characters |
| `companyName` | string | Yes | 2–150 characters |
| `phoneNumber` | string | Yes | 7–20 characters (`+`, digits, spaces, `-`, `()`) |
| `email` | string | Yes | Valid email address, max 150 characters |
| `productName` | string | Yes | 2–200 characters |
| `requiredQuantity` | string \| number | Yes | 1–100 characters |
| `message` | string | Yes | 5–2000 characters |

**Example Request:**

```json
{
  "customerName": "Anita Verma",
  "companyName": "Verma Industrial Solutions Pvt. Ltd.",
  "phoneNumber": "+91 9811122233",
  "email": "procurement@vermaindustrial.com",
  "productName": "Heavy-Duty Steel Valves",
  "requiredQuantity": "250 Units",
  "message": "Need quotation including GST and delivery timeline to Pune."
}
```

**Success Response (`201 Created`):**

```json
{
  "success": true,
  "message": "Your enquiry has been submitted successfully",
  "data": {
    "id": "674c5678abcd1234ef905678",
    "createdAt": "2026-12-01T10:05:00.000Z",
    "notifications": {
      "emailSent": true,
      "whatsapp": {
        "sent": false,
        "mode": "click_to_chat_fallback"
      }
    }
  }
}
```

---

### Error Responses

All errors follow a consistent JSON structure:

- **Validation Error (`400 Bad Request`):**

```json
{
  "success": false,
  "message": "Validation failed. Please check your input fields.",
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email address"
    }
  ]
}
```

- **CORS Rejection (`403 Forbidden`):**

```json
{
  "success": false,
  "message": "Not allowed by CORS policy"
}
```

- **Route Not Found (`404 Not Found`):**

```json
{
  "success": false,
  "message": "Route not found - GET /api/unknown"
}
```

- **Duplicate Submission (`409 Conflict`):**

```json
{
  "success": false,
  "message": "Duplicate enquiry detected. We have already received this enquiry."
}
```

- **Rate Limit Exceeded (`429 Too Many Requests`):**

```json
{
  "success": false,
  "message": "Too many form submissions from this IP, please try again after 15 minutes."
}
```

---

## Deploying to Render (Backend) & Vercel (Frontend)

### Render (Backend)

1. Create a new **Web Service** on [Render](https://render.com) connected to your repository.
2. Set **Root Directory** to `backend`.
3. Set **Build Command** to `npm install`.
4. Set **Start Command** to `npm start`.
5. Set **Health Check Path** to `/health`.
6. Add Environment Variables:
   - `NODE_ENV=production`
   - `MONGO_URI=<your-mongodb-atlas-uri>`
   - `FRONTEND_URL=https://<your-vercel-app>.vercel.app`
   - `EMAIL_USER=cp94150@gmail.com`
   - `EMAIL_PASS=<your-gmail-app-password>`
   - `WHATSAPP_ACCESS_TOKEN=<optional-meta-cloud-api-token>`
   - `WHATSAPP_PHONE_NUMBER_ID=<optional-meta-phone-number-id>`

### Vercel (React Frontend Integration)

In your React frontend on Vercel, set `VITE_API_URL` (or `REACT_APP_API_URL`) to your Render service URL (e.g., `https://jyoti-enterprises-api.onrender.com`) and send `POST` requests to `${API_URL}/api/contact` and `${API_URL}/api/enquiries` with `Content-Type: application/json`.
