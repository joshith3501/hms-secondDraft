# Hotel Frontend — Final Unified Angular CLI Project

This project is a complete Angular frontend for your Spring Boot microservices (Eureka, Gateway, User/Hotels/Booking services).

## Requirements
- Node.js (v18+ recommended)
- npm

## Run locally
1. Install dependencies:
```bash
npm install
```
2. Start dev server:
```bash
npx ng serve --open
```
- Opens at http://localhost:4200
- Expects API Gateway at http://localhost:8080 (change src/environments/environment.ts if different)

## Features
- JWT login and token handling
- CRUD: Hotels, Rooms (per hotel), Room Types, Users
- Booking management (checkin/checkout/cancel)
- Route guards for authentication and admin-only actions

If an endpoint path differs from your backend, update environment.apiBase or the service base URLs in src/app/services/*.ts
