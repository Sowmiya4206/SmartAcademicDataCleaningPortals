require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');


const authRoutes = require('./routes/auth');
const dataRoutes = require('./routes/data');


const app = express();


connectDB();


app.use(cors());
app.use(express.json());


app.use('/api/auth', authRoutes);
app.use('/api/data', dataRoutes);


app.listen(process.env.PORT, () =>
console.log(`Server running on ${process.env.PORT}`)
);