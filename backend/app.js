require("dotenv").config()
const express = require('express');
const routes = require('./routes/productRoutes');
const connectDB = require('./config/db')
const app = express();

app.use(express.json());


app.use("/api" , routes);

const PORT = process.env.PORT ||8000;
connectDB()
app.listen(PORT, () =>
  console.log(`Service listening on port${PORT}`)
);
