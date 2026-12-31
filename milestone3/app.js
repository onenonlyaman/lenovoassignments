const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

app.use(bodyParser.json());

app.use((req, res, next) => {
  console.log('Middleware executed');
  next();
});

mongoose.connect('your-mongodb-connection-string')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

app.get('/', (req, res) => {
  res.send('Welcome to Home Page');
});

app.get('/about', (req, res) => {
  res.send('About Page');
});

app.get('/users', (req, res) => {
  res.send('List of users');
});

app.post('/users', (req, res) => {
  res.send('User created successfully');
});

app.put('/users/:id', (req, res) => {
  res.send('User updated');
});

app.delete('/users/:id', (req, res) => {
  res.send('User deleted');
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});