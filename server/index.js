require('dotenv').config()
const port = 3000;
const express = require("express");
const cors = require("cors");
const app = express();
const DB = require('./config/db')
const corsOptions = require('./config/cors')

app.use(cors(corsOptions));
app.use(express.json())

app.listen(port,()=>{console.log(`Serveur lancé sur le port ${port}`)})