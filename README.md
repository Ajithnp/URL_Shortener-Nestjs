<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>


# 🚀 URL Shortener - Server (Backend API)

A robust RESTful API built with **NestJS**, **MongoDB (Mongoose)**, and **TypeScript**. Handles URL shortcode generation, click tracking analytics, dynamic URL redirection, and secure JWT-based user authentication using HTTP-only cookies.

---

## 🔗 Related Repository

- **Frontend Application (React):** [URL Shortener Client Repository](https://github.com/Ajithnp/URL_Shortener-Client)

---

## ✨ Features

- 🔐 **Authentication & Authorization**:
  - Registration, Login, Logout routines.
  - Dual token architecture: Access Tokens paired with Refresh Tokens stored in **HTTP-Only Cookies** for protection against XSS attacks.
  - Passport JWT Strategies & custom NestJS Guards (`JwtAuthGuard`, `JwtRefreshGuard`).
- ✂️ **Link Management**:
  - Unique short code generation algorithm.
  - Owner-restricted link listing with pagination and link deletion.
- ⚡ **Dynamic Redirection**:
  - Fast short code resolution and HTTP redirection to target destination URL.
  - Real-time click count tracking on redirection.
- 🛡️ **Validation & Error Handling**:
  - Global validation pipe using `class-validator` and `class-transformer`.
  - Standardized JSON API responses and custom exception filters.

---

## 🛠️ Tech Stack

- **Framework**: NestJS (v11)
- **Language**: TypeScript
- **Database**: MongoDB + Mongoose ODM
- **Security & Auth**: Passport.js (`passport-jwt`), Bcrypt, `cookie-parser`
- **Package Manager**: `pnpm`

---

## 📁 Project Architecture

```text
src/
├── auth/                # Authentication module (JWT, Strategies, Guards, Controllers)
├── common/              # Global Interceptors, Filters, Constants, Decorators
├── config/              # Environment configuration & Schema validation
├── database/            # Mongoose MongoDB connection module
├── links/               # Links module (Controller, Service, Schema, Repository, DTOs)
└── users/               # Users module (User schema, Service, Repository)
```

---

## ⚙️ Environment Setup

Create a `.env` file in the root of the `server` directory:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/url_shortener
JWT_ACCESS_SECRET=your_jwt_access_secret_key_here
JWT_REFRESH_SECRET=your_jwt_refresh_secret_key_here
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
BASE_URL=http://localhost:3000
CLIENT_URL=http://localhost:5173
```

---

## 📦 Getting Started

### Prerequisites

- Node.js `>= 18.x`
- `pnpm` package manager
- MongoDB instance running locally or via MongoDB Atlas

### Installation

1. Clone the server repository:
   ```bash
   git clone <server-repo-url>
   cd server
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Run the NestJS server:
   ```bash
   # Development mode (watch)
   pnpm run start:dev

   # Production mode
   pnpm run start:prod
   ```
   The backend server will run at **`http://localhost:3000`**.

4. Run tests:
   ```bash
   pnpm run test
   ```

5. Lint code:
   ```bash
   pnpm run lint
   ```

---

## 🛰️ API Endpoints Reference

### 🔐 Authentication (`/api/v1/auth`)

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/register` | Register a new user | Public |
| `POST` | `/login` | Authenticate user & receive tokens | Public |
| `POST` | `/refresh` | Refresh access token via HTTP-only cookie | Public |
| `POST` | `/logout` | Clear refresh cookie & log user out | Public |

### 🔗 Links Management (`/api/v1/links`)

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/` | Shorten a target URL | Private (JWT) |
| `GET` | `/` | Fetch user's shortened links (paginated) | Private (JWT) |
| `GET` | `/:shortCode` | Resolve short code & redirect to original URL | Public |
| `DELETE` | `/:id` | Delete a shortened link by ID | Private (JWT) |
