import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createEmployee, getEmployeeById, updateEmployeeById } from './api';
import { toast } from 'react-toastify';

const EmployeeForm = () => {
    const { id } = useParams(); // If ID exists, we are in EDIT mode
    const navigate = useNavigate();
    
    // Form State
    const [employee, setEmployee] = useState({
        name: '',
        email: '',
        phone: '',
        department: '',
        salary: '',
        profileImage: null 
    });
    
    // To show preview of selected image
    const [imagePreview, setImagePreview] = useState(null);
    const [isEditMode, setIsEditMode] = useState(false);

    // Fetch data if in Edit Mode
    useEffect(() => {
        if (id) {
            setIsEditMode(true);
            const fetchEmployee = async () => {
                const result = await getEmployeeById(id);
                if (result.success) {
                    setEmployee({
                        ...result.data,
                        profileImage: null // Reset file input
                    });
                    // Set existing image as preview
                    setImagePreview(result.data.profileImage);
                } else {
                    toast.error(result.message);
                }
            };
            fetchEmployee();
        }
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEmployee({ ...employee, [name]: value });
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setEmployee({ ...employee, profileImage: file });
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const formData = new FormData();
        formData.append('name', employee.name);
        formData.append('email', employee.email);
        formData.append('phone', employee.phone);
        formData.append('department', employee.department);
        formData.append('salary', employee.salary);
        
        if (employee.profileImage) {
            formData.append('profileImage', employee.profileImage);
        }

        try {
            let result;
            if (isEditMode) {
                result = await updateEmployeeById(id, formData);
            } else {
                result = await createEmployee(formData);
            }

            if (result.success) {
                toast.success(result.message || (isEditMode ? "Updated Successfully" : "Created Successfully"));
                navigate('/employees');
            } else {
                toast.error(result.message);
            }
        } catch (error) {
            toast.error("Server Error");
        }
    };

    return (
        <div className="container mt-5">
            <div className="card shadow-sm border-0">
                <div className="card-header bg-dark text-white">
                    <h4 className="mb-0">
                        {isEditMode ? '✏️ Edit Employee' : '➕ Add New Employee'}
                    </h4>
                </div>
                <div className="card-body p-4">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Full Name</label>
                                <input type="text" className="form-control" name="name" value={employee.name} onChange={handleChange} required />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Email</label>
                                <input type="email" className="form-control" name="email" value={employee.email} onChange={handleChange} required />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Phone</label>
                                <input type="text" className="form-control" name="phone" value={employee.phone} onChange={handleChange} required />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Department</label>
                                <input type="text" className="form-control" name="department" value={employee.department} onChange={handleChange} required />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Salary</label>
                                <input type="number" className="form-control" name="salary" value={employee.salary} onChange={handleChange} required />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Profile Image</label>
                                <input type="file" className="form-control" onChange={handleFileChange} />
                                {imagePreview && (
                                    <div className="mt-2">
                                        <img src={imagePreview} alt="Preview" style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '5px' }} />
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="d-flex justify-content-end mt-3">
                            <button type="button" className="btn btn-secondary me-2" onClick={() => navigate('/employees')}>Cancel</button>
                            <button type="submit" className="btn btn-primary">
                                {isEditMode ? 'Update Employee' : 'Create Employee'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default EmployeeForm;