const mongoose = require("mongoose");

const EmployeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phone: {
        type: String,
        required: true
    },
    department: {
        type: String,
        required: true
    },
    salary: {
        type: String,
        required: true
    },
    profileImage: {
        type: String, 
        required: false // Not everyone might have a profile pic
    }
}, { timestamps: true });

const EmployeeModel = mongoose.model("employees", EmployeeSchema);
module.exports = EmployeeModel;