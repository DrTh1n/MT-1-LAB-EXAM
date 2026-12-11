# MT1-LABEXAM — Hospital Patient Management Web Application

Sample MT1 Lab Examination — Full Stack Development (Node.js Lab Examination)

- **Technology:** Node.js, HTTP Module, FS Module, Express.js
- **Database:** Not Required (patient records are maintained in a JavaScript array)

## Project Structure

```
MT1-LABEXAM/
├── package.json
├── httpServer.js        # Part A: HTTP module server (port 3000)
├── expressApp.js        # Part B: Express REST API (port 4000)
├── public/              # Static files served using the FS module
│   ├── index.html
│   ├── style.css
│   └── script.js
└── screenshots/         # Server / Postman screenshots for submission
```

## Problem Statement

Develop a Hospital Patient Management Web Application using Node.js and Express.js. The application demonstrates the Node.js HTTP module, routing, handling different HTTP methods, serving static files using the FS module, and implementing REST APIs using Express.js.

## Setup

```bash
# 1. Initialize the project (already done for this repo)
npm init -y

# 2. Install Express
npm install express
```

## Running the Application

### Step 1: Start the HTTP Server (Part A)

```bash
node httpServer.js
```

Expected output:

```
HTTP Server running at http://localhost:3000
```

Open the following URLs in the browser:

- http://localhost:3000/ — welcome page (HTML)
- http://localhost:3000/patients — list of patients (JSON)
- http://localhost:3000/about — hospital information
- http://localhost:3000/index.html, /style.css, /script.js — static files served with the FS module

### Step 2: Start the Express Application (Part B)

Open another terminal and execute:

```bash
node expressApp.js
```

Expected output:

```
Express Server running at http://localhost:4000
```

## API Testing Using Postman

| Method | URL                          | Expected Result           |
| ------ | ---------------------------- | ------------------------- |
| GET    | http://localhost:4000/patients        | Display all patients  |
| GET    | http://localhost:4000/patients/1       | Display patient with ID 1 |
| POST   | http://localhost:4000/patients        | Add a new patient     |
| PUT    | http://localhost:4000/patients/1       | Update patient with ID 1  |
| DELETE | http://localhost:4000/patients/1       | Delete patient with ID 1  |

### Sample POST Request

Select **POST** in Postman, URL: `http://localhost:4000/patients`, then **Body → raw → JSON**:

```json
{
  "id": 4,
  "name": "Amit Kumar",
  "age": 35,
  "disease": "Fever",
  "doctorName": "Dr. Sharma"
}
```

Expected response (201 Created):

```json
{
  "message": "Patient added successfully",
  "patient": {
    "id": 4,
    "name": "Amit Kumar",
    "age": 35,
    "disease": "Fever",
    "doctorName": "Dr. Sharma"
  }
}
```

## Implementation Notes

### Part A — HTTP Module (`httpServer.js`, port 3000)

- Imports the built-in `http` module and creates a server with `http.createServer()`.
- Routing: `/` (welcome HTML), `/patients` (patient list JSON), `/about` (hospital information).
- HTTP methods: `GET /patients` and `POST /add-patient` (accepts JSON with `id`, `name`, `age`, `disease`, `doctorName`).
- Serves static files from `public/` using the `fs` module (with proper `Content-Type` headers and 404 for missing files).
- Returns HTTP 404 for invalid routes and handles malformed JSON gracefully.

### Part B — Express REST API (`expressApp.js`, port 4000)

- Uses `express.json()` middleware and starts with three sample patient records.
- CRUD endpoints: `GET /patients`, `GET /patients/:id`, `POST /patients`, `PUT /patients/:id`, `DELETE /patients/:id`.
- Returns 201 on successful creation and 404 when a patient is not found.

## General Guidelines Followed

1. Node.js and JavaScript (ES6 syntax).
2. Built-in `http` and `fs` modules used wherever specified (Part A).
3. Express.js used only for Part B.
4. No database — patient records are kept in an array of objects.
5. Both applications run independently on their specified ports (3000 and 4000).
