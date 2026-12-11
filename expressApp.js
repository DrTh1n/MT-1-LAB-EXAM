// ============================================================
// MT1 Lab Exam - Hospital Patient Management Web Application
// Part B: Patient Management REST API using Express.js
// Port: 4000
// ============================================================

const express = require('express');

const app = express();
const PORT = 4000;

// ------------------------------------------------------------
// B1. Configure middleware to parse incoming JSON requests
// ------------------------------------------------------------
app.use(express.json());

// Initialize the array with at least three sample patient records
let patients = [
  { id: 1, name: 'Amit Kumar', age: 35, disease: 'Fever', doctorName: 'Dr. Sharma' },
  { id: 2, name: 'Priya Singh', age: 28, disease: 'Migraine', doctorName: 'Dr. Mehta' },
  { id: 3, name: 'Rahul Verma', age: 42, disease: 'Hypertension', doctorName: 'Dr. Iyer' }
];

// ------------------------------------------------------------
// Helper: find a patient by id (route parameter)
// ------------------------------------------------------------
const findPatientById = (id) => patients.find((p) => p.id === id);

// ------------------------------------------------------------
// B2. CRUD Operations (REST API endpoints)
// ------------------------------------------------------------

// GET /patients -> Retrieve all patients
app.get('/patients', (req, res) => {
  res.status(200).json({
    message: 'Patients retrieved successfully',
    count: patients.length,
    patients: patients
  });
});

// GET /patients/:id -> Retrieve a patient by ID
app.get('/patients/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ error: 'Patient ID must be a number' });
  }

  const patient = findPatientById(id);
  if (!patient) {
    // Return 404 when a patient is not found
    return res.status(404).json({ error: `Patient with id ${id} not found` });
  }

  res.status(200).json(patient);
});

// POST /patients -> Add a new patient
app.post('/patients', (req, res) => {
  const newPatient = req.body;

  if (!newPatient || Object.keys(newPatient).length === 0) {
    return res.status(400).json({ error: 'Request body is required' });
  }

  // Validate required fields: id, name, age, disease, doctorName
  const requiredFields = ['id', 'name', 'age', 'disease', 'doctorName'];
  const missingFields = requiredFields.filter((field) => newPatient[field] === undefined);

  if (missingFields.length > 0) {
    return res.status(400).json({
      error: 'Missing required fields',
      missingFields: missingFields
    });
  }

  if (findPatientById(newPatient.id)) {
    return res.status(409).json({ error: `Patient with id ${newPatient.id} already exists` });
  }

  patients.push(newPatient);

  // Return 201 when a patient is successfully created
  res.status(201).json({
    message: 'Patient added successfully',
    patient: newPatient
  });
});

// PUT /patients/:id -> Update patient details
app.put('/patients/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ error: 'Patient ID must be a number' });
  }

  const patient = findPatientById(id);
  if (!patient) {
    // Return 404 when a patient is not found
    return res.status(404).json({ error: `Patient with id ${id} not found` });
  }

  const updates = req.body;
  if (!updates || Object.keys(updates).length === 0) {
    return res.status(400).json({ error: 'Request body is required for update' });
  }

  // Update only the allowed fields that are provided
  const allowedFields = ['name', 'age', 'disease', 'doctorName'];
  allowedFields.forEach((field) => {
    if (updates[field] !== undefined) {
      patient[field] = updates[field];
    }
  });

  res.status(200).json({
    message: 'Patient updated successfully',
    patient: patient
  });
});

// DELETE /patients/:id -> Delete a patient
app.delete('/patients/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ error: 'Patient ID must be a number' });
  }

  const index = patients.findIndex((p) => p.id === id);
  if (index === -1) {
    // Return 404 when a patient is not found
    return res.status(404).json({ error: `Patient with id ${id} not found` });
  }

  const deletedPatient = patients.splice(index, 1)[0];

  res.status(200).json({
    message: 'Patient deleted successfully',
    deletedPatient: deletedPatient
  });
});

// ------------------------------------------------------------
// B4. Handle invalid requests gracefully
// ------------------------------------------------------------

// 404 for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: `404 Not Found: no route defined for ${req.method} ${req.url}` });
});

// Global error handler (e.g. malformed JSON in request body)
app.use((err, req, res, next) => {
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON format in request body' });
  }
  res.status(500).json({ error: 'Internal server error' });
});

// ------------------------------------------------------------
// Start the Express server on port 4000
// ------------------------------------------------------------
app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
