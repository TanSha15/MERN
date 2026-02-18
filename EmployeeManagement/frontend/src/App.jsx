import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Import Components
import EmployeeManagementApp from "./Components/EmployeeManagementApp";
import EmployeeDetails from "./Components/EmployeeDetails";
import EmployeeForm from "./Components/EmployeeForm"; 

function App() {
  return (
    <BrowserRouter>
      {/* Toast Container Configuration */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />

      <Routes>
        {/* Redirect root to employees list */}
        <Route path="/" element={<Navigate to="/employees" />} />
        
        {/* LIST VIEW */}
        <Route path="/employees" element={<EmployeeManagementApp />} />
        
        {/* DETAILS VIEW */}
        <Route path="/employee/:id" element={<EmployeeDetails />} />
        
        {/* ADD VIEW */}
        <Route path="/employee/add" element={<EmployeeForm />} />
        
        {/* EDIT VIEW */}
        <Route path="/employee/edit/:id" element={<EmployeeForm />} />

        {/* CATCH ALL - Redirects unknown URLs back to home */}
        <Route path="*" element={<Navigate to="/employees" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;