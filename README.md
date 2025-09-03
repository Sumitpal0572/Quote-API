# Quote API

A simple **Express.js** backend that serves random inspirational quotes with **IP-based rate limiting**.

---

## 🛠 Tech Stack

- **Node.js & Express.js** – backend framework
- **Helmet** – security headers
- **CORS** – cross-origin resource sharing
- **Morgan** – request logging
- **dotenv** – environment variables
- **Swagger (swagger-jsdoc + swagger-ui-express)** – API documentation
- **Jest + Supertest** – unit tests
- **Rate Limiting** – custom in-memory rate limiter using `Map`

---

## ⚡ Features

- `GET /api/quote` – returns a random inspirational quote
- **Rate limiting:** 5 requests per minute per IP
- Logs each request: client IP, status, and response time
- Swagger/OpenAPI docs at `/docs`

---

## 🏗 Setup Instructions

1. Clone the repo:

```bash
git clone <https://github.com/Sumitpal0572/Quote-API>
cd quote-api
```
