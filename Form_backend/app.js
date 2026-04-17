const express = require('express');
require("dotenv").config();
const mongoose = require('mongoose');
const cors = require('cors');
const connectDB = require("./src/config/db");
const authRoutes = require("./src/router/authRoutes");

const app = express();
app.use(express.json());
app.use(cors());

// mongoose.connect('mongodb://localhost:27017/secureAuthDB')
//     // .then(() => console.log("DB Connected"))
//     .catch(err => console.log(err));
connectDB();

console.log("ihihih");

app.use('/api/auth', authRoutes);

// app.listen(5000, () => console.log(`Server running on http://localhost: ${PORT}`);


const PORT = process.env.PORT || 5001;

console.log(PORT);

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
})