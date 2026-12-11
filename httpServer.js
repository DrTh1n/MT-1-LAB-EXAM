// ============================================================
// MT1 Lab Exam - Hospital Patient Management Web Application
// Part A: HTTP Module Server (Node.js built-in http + fs modules)
// Port: 3000
// ============================================================

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

// Patient records maintained in a JavaScript array (no database required)
let patients = [
  { id: 1, name: 'Amit Kumar', age: 35, disease: 'Fever', doctorName: 'Dr. Sharma' },
  { id: 2, name: 'Priya Singh', age: 28, disease: 'Migraine', doctorName: 'Dr. Mehta' },
  { id: 3, name: 'Rahul Verma', age: 42, disease: 'Hypertension', doctorName: 'Dr. Iyer' }
];

// ------------------------------------------------------------
// Helper: send a JSON response with proper Content-Type header
// ------------------------------------------------------------
function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

// ------------------------------------------------------------
// Helper: send an HTML response with proper Content-Type header
// ------------------------------------------------------------
function sendHTML(res, statusCode, html) {
  res.writeHead(statusCode, { 'Content-Type': 'text/html' });
  res.end(html);
}

// ------------------------------------------------------------
// Helper: collect the request body before parsing it as JSON
// ------------------------------------------------------------
function getRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', () => resolve(body));
    req.on('error', (err) => reject(err));
  });
}

// ------------------------------------------------------------
// Helper: serve static files from the public/ directory
// using the fs module (with correct Content-Type headers)
// ------------------------------------------------------------
function serveStaticFile(res, fileName) {
  const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml'
  };

  const filePath = path.join(__dirname, 'public', fileName);

  fs.readFile(filePath, (err, content) => {
    if (err) {
      // File error handled gracefully -> 404
      sendJSON(res, 404, { error: 'File not found' });
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const contentType = mimeTypes[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  });
}

// ------------------------------------------------------------
// Create the HTTP server using http.createServer()
// ------------------------------------------------------------
const server = http.createServer(async (req, res) => {
  const url = req.url.split('?')[0]; // ignore query strings
  const method = req.method;

  // ---------- Route: / (Welcome message in HTML) ----------
  if (url === '/' && method === 'GET') {
    sendHTML(
      res,
      200,
      `<html>
  <head><title>Hospital Patient Management</title></head>
  <body style="font-family: Arial, sans-serif; text-align: center; margin-top: 80px;">
    <h1>Welcome to City Care Hospital</h1>
    <h2>Hospital Patient Management Web Application</h2>
    <p>Powered by the Node.js HTTP module (Part A).</p>
    <ul style="list-style: none; line-height: 1.8;">
      <li><a href="/patients">View Patients (JSON)</a></li>
      <li><a href="/about">About the Hospital</a></li>
      <li><a href="/index.html">Static Home Page (served via FS module)</a></li>
    </ul>
  </body>
</html>`
    );
    return;
  }

  // ---------- Route: /patients (GET -> JSON list) ----------
  if (url === '/patients' && method === 'GET') {
    sendJSON(res, 200, patients);
    return;
  }

  // ---------- Route: /add-patient (POST -> add new record) ----------
  if (url === '/add-patient' && method === 'POST') {
    try {
      const body = await getRequestBody(req);
      if (!body) {
        sendJSON(res, 400, { error: 'Request body is required' });
        return;
      }

      let newPatient;
      try {
        newPatient = JSON.parse(body);
      } catch (parseErr) {
        // Invalid JSON handled gracefully -> 400
        sendJSON(res, 400, { error: 'Invalid JSON format in request body' });
        return;
      }

      // Validate required fields: id, name, age, disease, doctorName
      const requiredFields = ['id', 'name', 'age', 'disease', 'doctorName'];
      const missingFields = requiredFields.filter((field) => newPatient[field] === undefined);

      if (missingFields.length > 0) {
        sendJSON(res, 400, {
          error: 'Missing required fields',
          missingFields: missingFields
        });
        return;
      }

      // Check for duplicate patient id
      if (patients.some((p) => p.id === newPatient.id)) {
        sendJSON(res, 409, { error: `Patient with id ${newPatient.id} already exists` });
        return;
      }

      patients.push(newPatient);
      sendJSON(res, 201, {
        message: 'Patient added successfully',
        patient: newPatient
      });
      return;
    } catch (err) {
      sendJSON(res, 500, { error: 'Internal server error while adding patient' });
      return;
    }
  }

  // ---------- Route: /about (Hospital information) ----------
  if (url === '/about' && method === 'GET') {
    sendJSON(res, 200, {
      hospitalName: 'City Care Hospital',
      established: 2005,
      address: '21 MG Road, Bengaluru, Karnataka',
      contact: '+91-80-4567-8900',
      departments: ['General Medicine', 'Cardiology', 'Neurology', 'Orthopaedics', 'Paediatrics'],
      message: 'Serving the community with dedicated and affordable healthcare since 2005.'
    });
    return;
  }

  // ---------- Static files (served using the fs module) ----------
  const staticRoutes = ['/index.html', '/style.css', '/script.js'];
  if (method === 'GET' && staticRoutes.includes(url)) {
    serveStaticFile(res, url.replace('/', ''));
    return;
  }

  // ---------- Error Handling: 404 for invalid routes ----------
  sendJSON(res, 404, { error: `404 Not Found: no route defined for ${method} ${url}` });
});

// ------------------------------------------------------------
// Configure the server to listen on port 3000
// Display an appropriate message when the server starts
// ------------------------------------------------------------
server.listen(PORT, () => {
  console.log(`HTTP Server running at http://localhost:${PORT}`);
});
