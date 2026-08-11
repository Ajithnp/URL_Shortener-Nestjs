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

A robust RESTful API built with **NestJS**, **MongoDB Atlas (Mongoose)**, **Redis Cloud**, and **TypeScript**. Handles URL shortcode generation, click tracking analytics, dynamic URL redirection, rate limiting, token blacklisting, and secure JWT-based user authentication using HTTP-only cookies.

---

## 🔗 Related Repository

- **Frontend Application (React):** [URL Shortener Client Repository](https://github.com/Ajithnp/URL_Shortener-Client)

---

## ✨ Features

- 🔐 **Authentication & Security**:
  - Registration, Login, and Logout flows.
  - Dual token architecture: Access Tokens paired with Refresh Tokens stored in **HTTP-Only Cookies** for defense against XSS attacks.
  - Passport JWT Strategies & custom NestJS Guards (`JwtAuthGuard`, `JwtRefreshGuard`).
  - **Token Blacklisting**: Redis-backed token revocation mechanism to blacklist invalidated access and refresh tokens upon user logout.
- ⚡ **Caching & Performance**:
  - **Redis Cloud Integration**: Integrated Redis Cloud as a high-performance cache layer for rapid URL lookups and state management.
- 🛡️ **Rate Limiting & Protection**:
  - **Rate Limiting**: Integrated `@nestjs/throttler` guard to prevent API abuse, brute-force login attempts, and DDoS attacks.
- ✂️ **Link Management**:
  - Unique short code generation algorithm.
  - Owner-restricted link listing with pagination and link deletion.
- 🔀 **Dynamic Redirection**:
  - Fast short code resolution and HTTP redirection to target destination URL.
  - Real-time click count tracking on redirection.
- 📋 **Validation & Error Handling**:
  - Global validation pipe using `class-validator` and `class-transformer`.
  - Standardized JSON API responses and custom exception filters.
- 🤖 **AI-Assisted Development**:
  - Developed using AI-assisted workflows with **Claude AI**, significantly saving development time, accelerating feature implementation, and scaffolding clean boilerplate code.

---

## 🛠️ Tech Stack

- **Framework**: NestJS (v11)
- **Language**: TypeScript
- **Database**: MongoDB Atlas (Cloud Database) + Mongoose ODM
- **Caching & Revocation**: Redis Cloud (`ioredis`)
- **Security & Auth**: Passport.js (`passport-jwt`), Bcrypt, `cookie-parser`
- **Rate Limiting**: `@nestjs/throttler`
- **Package Manager**: `pnpm`

---

## 📁 Project Architecture

```text
src/
├── auth/                # Authentication module (JWT, Strategies, Guards, Controllers, Blacklist)
├── cache/               # Redis Cloud caching module & service
├── common/              # Global Interceptors, Filters, Constants, Decorators
├── config/              # Environment configuration & Schema validation
├── database/            # Mongoose MongoDB Atlas connection module
├── links/               # Links module (Controller, Service, Schema, Repository, DTOs)
└── users/               # Users module (User schema, Service, Repository)
```

---

## ⚙️ Environment Setup

Create a `.env` file in the root of the `server` directory:

```env
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/url_shortener?retryWrites=true&w=majority
REDIS_URI=redis://:<password>@<redis-cloud-host>:<port>
JWT_ACCESS_TOKEN_SECRET=your_jwt_access_secret_key_here
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_TOKEN_SECRET=your_jwt_refresh_secret_key_here
JWT_REFRESH_EXPIRES_IN=7d
BASE_URL=http://localhost:3000
SHORT_CODE_LENGTH=6
BCRYPT_SALT_ROUNDS=10
PASSWORD_HASH_SECRET=your_password_hash_secret
```

---

## 📦 Getting Started

### Prerequisites

- Node.js `>= 18.x`
- `pnpm` package manager
- **MongoDB Atlas** database cluster (or local instance)
- **Redis Cloud** database instance (or local Redis server)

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
