import React, { useEffect, useState } from "react";
import EmployeeTable from "./EmployeeTable";
import { getAllEmployees } from "./api"; // Ensure this path is correct
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const EmployeeManagementApp = () => {

    const navigate = useNavigate();

  // State for storing API response
  const [employeeData, setEmployeeData] = useState({
    employees: [],
    pagination: {
      currentPage: 1,
      totalPages: 1,
      totalEmployees: 0
    }
  });

  // State for search input
  const [searchTerm, setSearchTerm] = useState("");

  // Function to fetch data from API
  const fetchEmployees = async (search = "", page = 1, limit = 5) => {
    try {
      const result = await getAllEmployees(search, page, limit);
      if (result.success) {
        setEmployeeData(result.data);
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error("Error fetching data");
    }
  };

  // Initial Fetch
  useEffect(() => {
    fetchEmployees(searchTerm);
  }, [searchTerm]); // Re-fetch when search term changes

  // Handlers for Pagination
  const handleNextPage = () => {
    if (employeeData.pagination.currentPage < employeeData.pagination.totalPages) {
      fetchEmployees(searchTerm, employeeData.pagination.currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (employeeData.pagination.currentPage > 1) {
      fetchEmployees(searchTerm, employeeData.pagination.currentPage - 1);
    }
  };

  return (
    <div className="container-fluid bg-light min-vh-100 p-4">
      <div className="card shadow-sm border-0">
        
        {/* Header */}
        <div className="card-header bg-dark text-white p-3">
          <div className="d-flex align-items-center">
            <h3 className="mb-0" style={{ letterSpacing: "0.5px" }}>
              🏢 Employee Management Portal
            </h3>
          </div>
        </div>

        <div className="card-body p-4">
          {/* Controls */}
          <div className="row mb-4 align-items-center justify-content-between g-3">
            <div className="col-md-4 col-lg-3">
              <button className="btn btn-primary px-4 w-100 w-md-auto"
           onClick={() => navigate('/employee/add')}>
                <i className="bi bi-plus-lg me-2"></i>Add Employee
              </button>
            </div>

            <div className="col-md-6 col-lg-5">
              <div className="input-group shadow-sm">
                <span className="input-group-text bg-white border-end-0">
                  🔍
                </span>
                <input
                  type="text"
                  className="form-control border-start-0 ps-0"
                  placeholder="Search by Name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Table Component - Passing Data as Props */}
          <div className="border bg-white rounded shadow-sm overflow-hidden">
            <EmployeeTable 
                employees={employeeData.employees} 
                pagination={employeeData.pagination}
                refreshData={() => fetchEmployees(searchTerm, employeeData.pagination.currentPage)}
            />
          </div>

          {/* Pagination Controls */}
          <div className="d-flex justify-content-between align-items-center mt-3">
            <span className="text-muted small">
                Showing Page {employeeData.pagination.currentPage} of {employeeData.pagination.totalPages}
            </span>
            <div>
                <button 
                    className="btn btn-outline-secondary btn-sm me-2" 
                    onClick={handlePreviousPage}
                    disabled={employeeData.pagination.currentPage === 1}
                >
                    Previous
                </button>
                <button 
                    className="btn btn-outline-primary btn-sm" 
                    onClick={handleNextPage}
                    disabled={employeeData.pagination.currentPage === employeeData.pagination.totalPages}
                >
                    Next
                </button>
            </div>
          </div>

        </div>
        
        <div className="card-footer text-muted text-end small bg-light">
          System Version 1.2.0
        </div>
      </div>
    </div>
  );
};

export default EmployeeManagementApp;