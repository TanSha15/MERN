import React from "react";
import { Link } from "react-router-dom";
import { deleteEmployeeById } from "./api";
import { toast } from "react-toastify";

const EmployeeTable = ({ employees, refreshData }) => { // Accept refreshData function

  const headers = ["Name", "Email", "Phone", "Department", "Actions"];

  const handleDelete = async (id) => {
      if(window.confirm("Are you sure you want to delete this employee?")) {
          const result = await deleteEmployeeById(id);
          if(result.success) {
              toast.success("Deleted successfully");
              refreshData(); // Call parent function to reload list
          } else {
              toast.error(result.message);
          }
      }
  }

  const TableRow = ({ employee }) => {
    return (
      <tr>
        <td>
          <Link to={`/employee/${employee._id}`} className="text-decoration-none text-dark fw-bold">
            {employee.name}
          </Link>
        </td>
        <td>{employee.email}</td>
        <td>{employee.phone}</td>
        <td><span className="badge bg-secondary">{employee.department}</span></td>
        <td>
          {/* EDIT BUTTON: Navigates to the Form Component */}
          <Link to={`/employee/edit/${employee._id}`} className="btn btn-sm btn-outline-primary me-2">
             <i className="bi bi-pencil-square">Edit</i>
          </Link>
          
          {/* DELETE BUTTON: Calls API directly */}
          <button 
            className="btn btn-sm btn-outline-danger" 
            onClick={() => handleDelete(employee._id)}
          >
            <i className="bi bi-trash">Delete</i>
          </button>
        </td>
      </tr>
    );
  };

  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle mb-0">
        <thead className="table-dark small text-uppercase">
          <tr>
            {headers.map((header, i) => (<th key={i} className="py-3">{header}</th>))}
          </tr>
        </thead>
        <tbody>
          {employees && employees.length > 0 ? (
            employees.map((emp) => (<TableRow key={emp._id} employee={emp} />))
          ) : (
            <tr><td colSpan="5" className="text-center py-4 text-muted">No Employees Found</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;