const EmployeeModel = require("../models/employeeModel");

//CREATE A EMPLOYEE
const createEmployee = async (req, res) => {
  try {
    const { name, email, phone, department, salary } = req.body;

    // Handle Image: If a file was uploaded, use the Cloudinary URL; otherwise, null
    const profileImage = req.file ? req.file.path : null;

    const emp = new EmployeeModel({
      name,
      email,
      phone,
      department,
      salary,
      profileImage,
    });

    await emp.save();

    res.status(201).json({
      message: "Successfully created the employee",
      success: true,
      data: emp,
    });
  } catch (error) {
    console.log("Error creating employee:", error);
    res.status(500).json({
      message: "Server error while creating employee",
      success: false,
      error: error,
    });
  }
};

// TO FETCH ALL EMPLOYEES
const getAllEmployees = async (req, res) => {
  try {

    let { page, limit, search } = req.query;


    page = parseInt(page) || 1;
    limit = parseInt(limit) || 5;

    const skip = (page - 1) * limit;


    let searchCriteria = {};
    if (search) {
      searchCriteria = {
        name: {
          $regex: search,
          $options: "i", // case insensitive
        },
      };
    }


    const totalEmployees = await EmployeeModel.countDocuments(searchCriteria);

    const emps = await EmployeeModel.find(searchCriteria)
      .skip(skip)
      .limit(limit)
      .sort({ updatedAt: -1 }); 

    // Calculate total pages
    const totalPages = Math.ceil(totalEmployees / limit);

    res.status(200).json({
      message: "Employees fetched successfully",
      success: true,
      data: {
        employees: emps,
        pagination: {
          totalEmployees,
          currentPage: page,
          totalPages,
          pageSize: limit,
        },
      },
    });
  } catch (error) {
    console.log("Error fetching employees:", error);
    res.status(500).json({
      message: "Server error while fetching employees",
      success: false,
      error: error,
    });
  }
};

//TO FETCH ONE EMPLOYEE BY ID

const getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;

    const emp = await EmployeeModel.findById(id);

    if (!emp) {
      return res.status(404).json({
        message: "Employee not found",
        success: false,
      });
    }

    res.status(200).json({
      message: "Successfully fetched the employee",
      success: true,
      data: emp,
    });
  } catch (error) {
    console.log("Error fetching employee:", error);
    res.status(500).json({
      message: "Failed to fetch the employee",
      success: false,
      error: error,
    });
  }
};

//DELETE EMPLOYEE BY ID

const deleteEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;

    const emp = await EmployeeModel.findByIdAndDelete(id);

    if (!emp) {
      return res.status(404).json({
        message: "Employee not found",
        success: false,
      });
    }

    res.status(200).json({
      message: "Employee deleted successfully!",
      success: true,
      data: emp,
    });
  } catch (error) {
    console.log("Error deleting employee:", error);
    res.status(500).json({
      message: "Failed to delete the employee",
      success: false,
      error: error,
    });
  }
};

//USE ID TO UPDATE THE EMPLOYEE
const updateEmployeeById = async (req, res) => {
  try {
    const { name, phone, email, salary, department } = req.body;
    const { id } = req.params;

    // Create the update object
    let updateData = { name, phone, email, salary, department };

    if (req.file) {
      updateData.profileImage = req.file.path;
    }

    const updatedEmp = await EmployeeModel.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    //Handle case where no ID
    if (!updatedEmp) {
      return res.status(404).json({
        message: "Employee not found",
        success: false,
      });
    }

    res.status(200).json({
      message: "Employee updated successfully",
      success: true,
      data: updatedEmp,
    });
  } catch (error) {
    console.log("Error while updating employee:", error);
    res.status(500).json({
      message: "Error while updating the data",
      success: false,
      error: error,
    });
  }
};

module.exports = {
  createEmployee,
  getAllEmployees,
  getEmployeeById,
  deleteEmployeeById,
  updateEmployeeById,
};
