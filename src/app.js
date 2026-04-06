const express = require('express');
const cors = require('cors');

const userRoutes = require('./routes/userRoutes');
const financialRoutes = require('./routes/financialRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api', userRoutes);
app.use('/api', financialRoutes);

// Test route
app.get('/', (req, res) => {
  res.send('API Running...');
});

module.exports = app;