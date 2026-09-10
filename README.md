# MEF Backend

A Node.js + Express REST API for entity management. Provides CRUD operations for entities with MySQL persistence.

Organized as a **modular monolith**: shared infrastructure under `src/shared/`, feature modules under `src/modules/`, each exposing a router.


## Tech Stack

| Technology | Purpose |
|------------|---------|
| **Node.js** | JavaScript runtime |
| **Express 5** | Web framework for routing and middleware |
| **MySQL** | Relational database |
| **mysql2** | MySQL client with Promise support |
| **CORS** | Cross-origin resource sharing |
| **Axios** | HTTP client (for backend-to-backend or external API calls) |
| **jsonwebtoken** | JWT authentication (middleware available) |
| **Nodemon** | Development server with hot reload |

---

## Project Structure

```
nodejs-initializer/
├── database/
│   └── db.sql                 # Schema and seed data for entity_db
├── src/
│   ├── shared/
│   │   ├── config.js          # MySQL connection pool
│   │   └── middleware/
│   │       └── authMiddleware.js  # JWT verification
│   ├── modules/
│   │   └── entities/
│   │       ├── repository.js  # Raw SQL / data access
│   │       ├── service.js     # Business logic
│   │       ├── controller.js  # HTTP request/response
│   │       ├── routes.js      # Route definitions
│   │       └── index.js       # Public API: { router }
│   └── app.js                 # Express setup, mounts module routers
├── app.js                     # Entry point → requires ./src/app
├── package.json
└── .env                       # Environment variables (create from template below)
```

Each module owns its own layers (repository → service → controller → routes) and exports a router from `index.js`. The app mounts those routers; shared concerns (config, auth) live in `src/shared/`.

---

## Getting Started

### Prerequisites

- **Node.js** (v18+ recommended)
- **MySQL** (v8+ recommended)

### 1. Clone and install

```bash
git clone https://github.com/ICEP-DEV/MEF.Backend
cd MEF.Backend
npm install
```

### 2. Database setup

Create the database and tables using the provided SQL:

```bash
mysql -u root -p < database/db.sql
```

Or run the contents of `database/db.sql` in MySQL Workbench or another client.

### 3. Configure environment

Create a `.env` file in the project root:

```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=your_mysql_password
DB_NAME=entity_db
JWT_SECRET=your_super_secret_jwt_key
CORS_ORIGIN=http://localhost:3000
```

> **Note:** The current `src/shared/config.js` uses hardcoded values. For production, update it to read from `process.env` (e.g. `process.env.DB_HOST`, `process.env.DB_PASS`).

### 4. Run the server

**Development** (with hot reload):

```bash
npm run dev
```

**Production**:

```bash
node app.js
```

The API will be available at `http://localhost:5000`.

---

## API Reference

Base URL: `http://localhost:5000`

### Entities

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/entities` | Get all entities |
| `POST` | `/entities` | Add a new entity |
| `PUT` | `/entities/:id` | Update a entity by ID |
| `DELETE` | `/entities/:id` | Delete a entity by ID |

### Request/Response Examples

**GET /entities** – List all entities

```json
// Response 200
[
  { "id": 1, "name": "Alice Johnson", "email": "alice@example.com", "course": "Computer Science", "created_at": "..." },
  { "id": 2, "name": "Bob Smith", "email": "bob@example.com", "course": "Mathematics", "created_at": "..." }
]
```

**POST /entities** – Create a entity

```json
// Request body
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "course": "Physics"
}

// Response 201
{ "message": "EntityName added successfully" }
```

**PUT /entities/:id** – Update a entity

```json
// Request body
{
  "name": "Jane Doe",
  "email": "jane.updated@example.com",
  "course": "Chemistry"
}

// Response 200
{ "message": "EntityName updated successfully" }
```

**DELETE /entities/:id** – Delete a entity

```json
// Response 200
{ "message": "EntityName deleted successfully" }
```

---

## Database Schema

**Database:** `entity_db`

**Table: `entities`**

| Column     | Type         | Constraints                    |
|------------|--------------|--------------------------------|
| `id`       | INT          | AUTO_INCREMENT, PRIMARY KEY    |
| `name`     | VARCHAR(100) | NOT NULL                       |
| `email`    | VARCHAR(100) | UNIQUE                         |
| `course`   | VARCHAR(50)  |                                |
| `created_at` | TIMESTAMP  | DEFAULT CURRENT_TIMESTAMP      |

---

## Calling the API from the Frontend (Axios)

The MEF Frontend uses **Axios** to call this backend. Configure the frontend with the backend base URL and use the API client.

### 1. Configure the frontend

In the frontend `.env`:

```env
VITE_API_URL=http://localhost:5000
```

### 2. Use the API client

The frontend provides `entitiesApi` in `src/lib/api.js`. Example usage:

```javascript
import { entitiesApi } from '../lib'

// GET all entities
const { data } = await entitiesApi.getAll();

// POST create
await entitiesApi.create({ name: 'Jane', email: 'jane@example.com', course: 'Physics' });

// PUT update
await entitiesApi.update(1, { name: 'Jane Doe', email: 'jane@example.com', course: 'Chemistry' });

// DELETE
await entitiesApi.delete(1);
```

### 3. CORS

Ensure the backend allows the frontend origin. By default, `app.use(cors())` allows all origins in development. For production, configure CORS with your frontend URL (e.g. `http://localhost:5173` for Vite).

---

## Using Axios in the Backend (External APIs)

The backend includes **Axios** for outbound HTTP requests (e.g. calling third-party APIs). Example:

```javascript
const axios = require('axios');

// GET request
const { data } = await axios.get('https://api.example.com/users');

// POST request
const { data } = await axios.post('https://api.example.com/webhook', { event: 'created' }, {
  headers: { 'Content-Type': 'application/json' },
});

// With error handling
try {
  const res = await axios.get('https://api.example.com/data');
  console.log(res.data);
} catch (err) {
  console.error(err.response?.status, err.response?.data);
}
```

---

## Authentication

The project includes `src/shared/middleware/authMiddleware.js` for JWT-based authentication. It expects:

- **Header:** `token: Bearer <jwt_token>`
- **Secret:** Configured in `authMiddleware.js` (move to `.env` for production)

The entity routes currently do **not** use this middleware, so the API is open. To protect routes, add the middleware in `src/modules/entities/routes.js`:

```javascript
const { authMiddleware } = require("../../shared/middleware/authMiddleware");

router.get("/", authMiddleware, getEntities);
router.post("/", authMiddleware, addEntityName);
// ... etc
```

---

## Available Scripts

| Command      | Description                                      |
|--------------|--------------------------------------------------|
| `npm run dev` | Start server with Nodemon (hot reload)          |
| `npm test`   | Run tests (placeholder – no tests configured)   |

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| **Connection refused / ECONNREFUSED** | Ensure MySQL is running and `src/shared/config.js` credentials match your setup. |
| **Table doesn't exist** | Run `database/db.sql` to create the schema. |
| **CORS errors from frontend** | Verify `CORS_ORIGIN` in `.env` matches your frontend URL (e.g. `http://localhost:5173` for Vite). |
| **Port already in use** | Change `PORT` in `.env` or stop the process using port 5000. |

---

## Security Notes

- Do **not** commit `.env` or credentials to version control.
- Use strong, unique values for `JWT_SECRET` in production.
- Replace hardcoded database credentials in `src/shared/config.js` with environment variables.
- Consider adding request validation (e.g. `express-validator`) for POST/PUT bodies.
