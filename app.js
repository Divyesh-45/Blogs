const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const Response = require('./src/utils/response');
const response = new Response.init();
const connectToDb = require('./config/mongo.connection');
const router = require('./src/routes/index');
require('dotenv').config();

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, '/public')));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const server = require('http').createServer(app);

// Connect to database
connectToDb();

// extend req and res
app.get('/', (req, res) => {
  return res.send('Server is running........');
});

app.use('/api', router);

// catch 404 and forward to error handler
app.use(function (req, res) {
  return response.notFound(res);
});

// error handler
app.use(function (err, req, res) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.send({
    status: err.status,
    message: err.message,
  });
});

const port = parseInt(process.env.PORT || 3003);

server.listen(port, () => {
  console.log(`Server running on port: ${port}`);
});
