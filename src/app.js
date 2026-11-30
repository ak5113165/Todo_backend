const express = require('express');
const cors = require('cors');
const todoRoutes = require('./routes/todoRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

// POST/PUT must send a JSON body; otherwise req.body is empty/undefined
app.use((req, res, next) => {
  if (['POST', 'PUT'].includes(req.method) && !req.is('application/json')) {
    return res
      .status(415)
      .json({ message: 'Body must be JSON. Set header Content-Type: application/json' });
  }
  next();
});

app.get('/', (req, res) => res.json({ message: 'To-do API is running' }));
app.use('/api/todos', todoRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
