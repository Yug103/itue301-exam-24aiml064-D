# SwiftParcel Courier Booking & Tracking System

**Course:** ITUE301 – Advanced Web Development Frameworks  
**University:** CHARUSAT University  
**Set:** A  
**Stack:** React/Vite, React Router, Express.js, Node.js, MongoDB, Mongoose, JWT, bcrypt, node-cache, EventEmitter

## Project overview
SwiftParcel is a full-stack courier booking and tracking application. Customers register/login, book parcels, view their shipments, filter parcel status, and cancel booked parcels. Agents manage hub availability and advance parcel delivery status.

## Features
- JWT customer/agent authentication and protected routes
- Live server-calculated parcel charges
- Parcel listing, status filtering, and cancellation
- Agent-only hub and delivery operations
- 60-second node-cache with cache-header evidence
- Non-blocking parcel-booked EventEmitter notification
- Responsive React dashboard

## Folder structure
```text
AWDF/
├── frontend/
│   ├── public/
│   ├── src/assets/
│   ├── src/components/Navbar.jsx
│   ├── src/components/ParcelCard.jsx
│   ├── src/components/ProtectedRoute.jsx
│   ├── src/context/AuthContext.jsx
│   ├── src/pages/
│   ├── src/services/api.js
│   ├── src/App.jsx
│   ├── src/main.jsx
│   └── src/index.css
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/Customer.js
│   ├── models/Hub.js
│   ├── models/Parcel.js
│   ├── routes/
│   ├── events/parcelEvents.js
│   ├── listeners/notificationListener.js
│   ├── server.js
│   └── seed.js
├── screenshots/task1..task5/
├── report/
└── README.md
```

## Prerequisites
- Node.js 18+
- MongoDB 7/8 running locally
- MongoDB Compass (optional)
- A modern browser

## MongoDB setup
Windows with MongoDB installed:
```powershell
Get-Service MongoDB
Start-Service MongoDB
```
Default connection: `mongodb://localhost:27017/swiftparcel`

## Environment setup
Copy examples and adjust values:
```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```
Backend: `PORT`, `MONGO_URI`, `JWT_SECRET`  
Frontend: `VITE_API_URL=http://localhost:5000`

Never commit `.env` or secrets.

## Installation and run commands
Backend:
```powershell
cd backend
npm install
npm run seed
node server.js
```
`npm start` is also supported.

Frontend:
```powershell
cd frontend
npm install
npm run dev
```
Open `http://127.0.0.1:5173/`.

Build and verify lazy chunk:
```powershell
cd frontend
npm run build
```

## Seed credentials
- Customer: `customer@swiftparcel.test` / `Customer@123`
- Agent: `agent@swiftparcel.test` / `Agent@123`
- Owner: `owner@swiftparcel.test` / `Owner@123`

The owner quick-login button on the login page fills the owner credentials and redirects to `/owner` after successful authentication. The owner dashboard monitors every parcel and hub, summarizes status/revenue/customer counts, and is backed by the owner-only `GET /api/v1/parcels/all` endpoint.

## API endpoints
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/v1/auth/register` | Public | Register customer |
| POST | `/api/v1/auth/login` | Public | Login and receive JWT |
| GET | `/api/v1/hubs` | Public | List hubs; cached 60 seconds |
| PATCH | `/api/v1/hubs/:id` | Agent/Admin | Toggle hub availability |
| POST | `/api/v1/parcels` | Customer | Book parcel |
| GET | `/api/v1/parcels/my` | Customer | List owned parcels |
| PATCH | `/api/v1/parcels/:id/cancel` | Owner customer | Cancel booked parcel |
| PATCH | `/api/v1/parcels/:id/status` | Agent/Admin | Advance delivery status |
| GET | `/api/v1/hubs/cities` | Public | List supported cities for collection and delivery |

## City collection and route pricing
- The booking form provides collection-city hubs and a separate receiving-city dropdown.
- Receiving city must be different from collection city.
- Public city catalogue: `GET /api/v1/hubs/cities`.
- Server charge formula: `Standard = round(50 + 20 × weightKg + originCityRate + destinationCityRate)`.
- Express: `round((50 + 20 × weightKg + originCityRate + destinationCityRate) × 1.5)`.
- Each supported city has a different route rate, while the frontend also calculates the live estimate before booking.

## Richardson Maturity Model
The API is at **Level 2**. It uses resource-oriented URLs and meaningful HTTP methods/status codes for CRUD operations. It does not implement Hypermedia controls (HATEOAS), so it is not Level 3.

## Task 2 bundle evidence
Genuine build output after lazy loading:

| Build state | Main JavaScript chunk | Separate chunk |
|---|---:|---:|
| After lazy loading | 274.37 kB (86.99 kB gzip) | AgentPanel 1.81 kB (0.82 kB gzip) |

A before-lazy build is not represented as measured evidence because the project was implemented with lazy loading as part of the initial build. Capture a genuine before/after comparison by temporarily inlining `AgentPanel` and running `npm run build` if required for the report.

## Task 5 cache measurements
Measured with PowerShell Stopwatch on December 8, 2026:

| Request | Time 1 ms | Time 2 ms | Time 3 ms | Average ms |
|---|---:|---:|---:|---:|
| MISS | 12.50 | 12.15 | 12.03 | 12.22 |
| HIT | 10.84 | 10.15 | 10.18 | 10.39 |

On this local run, cache hits averaged lower than misses because hits avoid the MongoDB hub query and serialize the in-memory NodeCache value.

## Event ordering evidence
A genuine run logged:

```text
[POST] [/api/v1/parcels] [201] [3.78 ms]
[NOTIFY] start 2026-12-08T09:21:21.735Z SPMXEHP6BOVTJ6O customer@swiftparcel.test
[NOTIFY] done 2026-12-08T09:21:23.736Z Anand
```

The 201 response is logged before notification start, and completion occurred approximately two seconds later.

## Scaling analysis
Three backend instances behind a load balancer would not share the process-local node-cache: each instance could hold stale hub data unless Redis is used for shared caching. The in-process EventEmitter also only reaches listeners inside that same Node.js process. Redis for shared caching and Redis Pub/Sub or RabbitMQ for durable/distributed event delivery would remove these single-instance limitations.

## Genuine screenshot capture instructions
Save files in the matching `screenshots/taskN/` folder.

**Task 1:** Capture login, registration, booking page at a live estimated charge, My Parcels, a ParcelCard status badge, and agent panel.

**Task 2:** Capture My Parcels status filter, successful booking tracking ID, terminal `npm run build` output showing AgentPanel chunk, Chrome DevTools Network with Slow 3G selected, and network entry for `AgentPanel-*.js` after opening `/agent`.

**Task 3:** Use Postman for register, login, hubs, parcel POST, missing-token 401, and customer/agent role restrictions.

**Task 4:** In MongoDB Compass capture `Customer`, `Hub`, `Parcel` collections, a parcel document, and a duplicate or validation error.

**Task 5:** In Postman capture X-Cache MISS and HIT, cache invalidation after an agent PATCH, and in the terminal capture 201 POST followed by notification start/done.

No screenshot or measured timing is fabricated: the folders remain available for the student to place actual browser/tool evidence.

## Testing commands
Use PowerShell `Invoke-RestMethod` or Postman. Start MongoDB, seed, start backend, then start frontend. Test registration/login, protected routes, booking, filters, cancellation, hub toggle, status flow, cache headers, and unknown-route 404.
