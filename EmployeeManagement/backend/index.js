require("dotenv").config();
const express = require("express");
const app = express();
const bodyParser = require('body-parser'); 
const cors = require('cors'); 

require("./models/db"); // Connect to DB

const PORT = process.env.PORT || 8080;

app.use(bodyParser.json());
app.use(express.json()); 
app.use(cors()); 

const EmployeeRouter = require("./routes/employeeRoutes");

// Test Route
app.get("/", (req, res) => {
    res.send("Employee Management Server is running!");
});

app.use("/api/employees",EmployeeRouter);

app.listen(PORT, () => {
    console.log(`Server is running at port ${PORT}`);
});