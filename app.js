
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const express = require('express');
const mongoose = require('mongoose');
const path = require('path')
require('dotenv').config()

const bookRoutes = require('./routes/book')
const userRoutes = require('./routes/user')


const app = express();
mongoose.connect(process.env.MONGODB_CONNECT)

  .then(() => console.log('Connexion à MongoDB réussie !'))
  .catch((error) => console.log('Connexion à MongoDB échouée !', error));



  
  app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
    next();
  });
  
  app.use(express.json());

  app.use('/api/books', bookRoutes )
  app.use('/api/auth', userRoutes)
  app.use('/books', express.static(path.join(__dirname,'image')))



module.exports = app;