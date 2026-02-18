const express = require("express");
const router = express.Router(); 
const { createEmployee, getAllEmployees, getEmployeeById, deleteEmployeeById, updateEmployeeById } = require("../controller/employeeController");
const { cloudinaryFileUploader } = require("../middleware/fileUploader");


//ALL EMPLOYEES
router.get("/", getAllEmployees);

//CREATE EMPLOYEE
router.post("/", cloudinaryFileUploader.single("profileImage"), createEmployee);

//SINGLE EMPLOYEE
router.get("/:id",getEmployeeById);

//DELETE SINGLE EMPLOYEE
router.delete("/:id",deleteEmployeeById);

//UPDATE EMPLOYEE
router.put("/:id", cloudinaryFileUploader.single("profileImage"), updateEmployeeById)

module.exports = router;