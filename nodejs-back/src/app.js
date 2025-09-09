const express = require('express');
var bodyParser = require('body-parser')
const app = express();
const path = require('path');

const router = express.Router();

//Rotas
var jsonParser = bodyParser.json()
var urlencodedParser = bodyParser.urlencoded({ extended: false })
require("dotenv-safe").config();
const jwt = require('jsonwebtoken');
const index = require('./routes/index');
const produtosRoutes = require('./routes/produtos');
const authRoute = require('./routes/auth');
const caixaRoutes = require('./routes/caixa');

require('./mongodb');
var cors = require('cors');
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(function(req, res, next) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Credentials', true);
  next();
});

app.use('/', jsonParser, index);
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
app.use('/produtos', jsonParser, produtosRoutes);
app.use('/caixa', jsonParser, caixaRoutes);
app.use('/auth', jsonParser, authRoute);

module.exports = app;
