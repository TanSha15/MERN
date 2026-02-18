import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
// Ensure you have an API function to get a single employee
import { getEmployeeById, deleteEmployeeById } from './api'; 

const EmployeeDetails = () => {
    const { id } = useParams(); // Get ID from URL
    const navigate = useNavigate();
    const [employee, setEmployee] = useState(null);

    // Fetch Employee Data
    useEffect(() => {
        const fetchEmployeeDetails = async () => {
            try {
                // You need to ensure getEmployeeById is defined in your api.js
                const result = await getEmployeeById(id);
                if(result.success) {
                    setEmployee(result.data);
                } else {
                    toast.error("Failed to load employee details");
                }
            } catch (err) {
                toast.error("Error fetching data");
            }
        };

        fetchEmployeeDetails();
    }, [id]);

    // Handle Delete
    const handleDelete = async () => {
        if(window.confirm("Are you sure you want to delete this employee record?")) {
             try {
                 const result = await deleteEmployeeById(id);
                 if(result.success) {
                     toast.success("Employee record deleted successfully");
                     navigate('/employees'); // Redirect to list
                 } else {
                     toast.error(result.message);
                 }
             } catch (err) {
                 toast.error("Server error during deletion");
             }
        }
    };

    if (!employee) {
        return <div className="text-center mt-5">Loading Employee Record...</div>;
    }

    return (
        <div className="container-fluid bg-light min-vh-100 p-4">
            <div className="container">
                
                {/* Back Button */}
                <button className="btn btn-outline-secondary mb-3" onClick={() => navigate(-1)}>
                    <i className="bi bi-arrow-left me-2"></i>Back to List
                </button>

                <div className="card shadow-sm border-0">
                    <div className="card-header bg-dark text-white p-3">
                        <h4 className="mb-0">
                            <i className="bi bi-person-lines-fill me-2"></i>
                            Employee Profile
                        </h4>
                    </div>
                    
                    <div className="card-body p-4">
                        <div className="row">
                            {/* Left Column: Profile Image */}
                            <div className="col-md-4 text-center mb-4 mb-md-0 border-end">
                                <img 
                                    src={employee.profileImage || "https://via.placeholder.com/200"} 
                                    alt={employee.name} 
                                    className="img-fluid rounded-circle mb-3 border shadow-sm"
                                    style={{ width: '200px', height: '200px', objectFit: 'cover' }}
                                />
                                <h4 className="fw-bold">{employee.name}</h4>
                                <span className="badge bg-secondary fs-6">{employee.department}</span>
                            </div>

                            {/* Right Column: Details */}
                            <div className="col-md-8 ps-md-4">
                                <h5 className="text-muted border-bottom pb-2 mb-3">Contact & Employment Information</h5>
                                
                                <div className="row mb-3">
                                    <div className="col-sm-4 fw-bold text-secondary">Email:</div>
                                    <div className="col-sm-8">{employee.email}</div>
                                </div>
                                <div className="row mb-3">
                                    <div className="col-sm-4 fw-bold text-secondary">Phone:</div>
                                    <div className="col-sm-8">{employee.phone}</div>
                                </div>
                                <div className="row mb-3">
                                    <div className="col-sm-4 fw-bold text-secondary">Department:</div>
                                    <div className="col-sm-8">{employee.department}</div>
                                </div>
                                <div className="row mb-3">
                                    <div className="col-sm-4 fw-bold text-secondary">Salary:</div>
                                    <div className="col-sm-8">₹ {employee.salary}</div>
                                </div>
                                <div className="row mb-3">
                                    <div className="col-sm-4 fw-bold text-secondary">Date Joined:</div>
                                    <div className="col-sm-8">{new Date(employee.createdAt).toLocaleDateString()}</div>
                                </div>

                                {/* Action Buttons */}
                                <div className="mt-5">
                                    <button 
                                        className="btn btn-primary me-3 px-4"
                                        onClick={() => navigate(`/employee/edit/${employee._id}`)} // Navigate to Edit Page
                                    >
                                        <i className="bi bi-pencil-square me-2"></i>Edit Profile
                                    </button>
                                    <button 
                                        className="btn btn-danger px-4"
                                        onClick={handleDelete}
                                    >
                                        <i className="bi bi-trash me-2"></i>Delete Record
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="card-footer bg-light text-muted small">
                        Employee ID: {employee._id}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default EmployeeDetails;
