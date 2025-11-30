const express = require('express');
const connectDB = require('./config/dbConnection');
const {getContact} = require("./controllers/contactController");
const dotenv = require("dotenv").config();


connectDB();
const app = express();

const port = process.env.PORT || 5000;

app.use(express.json());
app.use("/api/contacts", require("./routes/contactsRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use(require("./middleware/errorHandler"));

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});