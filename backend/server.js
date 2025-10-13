const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors()); // ca să poți face requesturi din React fără probleme CORS

// Date demo
const clients = [
  { id: 1, name: 'Ion Popescu', email: 'ion.popescu@example.com', phone: '0722123456' },
  { id: 2, name: 'Maria Ionescu', email: 'maria.ionescu@example.com', phone: '0733987654' },
  { id: 3, name: 'Andrei Georgescu', email: 'andrei.georgescu@example.com', phone: '0744123456' }
];

// Endpoint GET /api/clients
app.get('/api/clients', (req, res) => {
  res.json(clients);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Serverul rulează pe http://localhost:${PORT}`);
});
