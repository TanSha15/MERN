const BASE_URL = 'http://localhost:8080'; 

export const getAllEmployees = async (search = '', page = 1, limit = 5) => {
    try {
        const url = `${BASE_URL}/api/employees?search=${search}&page=${page}&limit=${limit}`;

        const options = {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        };
        const response = await fetch(url, options);
        const data = await response.json();

        return data;
    } catch (err) {
        return {
            success: false, 
            message: 'Network error or server is down', 
            error: err 
        };
    }
}


export const getEmployeeById = async (id) => {
    try {
        const url = `${BASE_URL}/api/employees/${id}`;
        const options = {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        };
        const response = await fetch(url, options);
        return await response.json();
    } catch (err) {
        return {
            success: false,
            message: 'Network error',
            error: err
        };
    }
}

export const deleteEmployeeById = async (id) => {
    try {
        const url = `${BASE_URL}/api/employees/${id}`;
        const options = {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        };
        const response = await fetch(url, options);
        return await response.json();
    } catch (err) {
        return {
            success: false,
            message: 'Error deleting employee',
            error: err
        };
    }
}


export const createEmployee = async (formData) => {
    try {
        const url = `${BASE_URL}/api/employees`;
        const options = {
            method: 'POST',
            body: formData 
        };
        const response = await fetch(url, options);
        return await response.json();
    } catch (err) {
        return { success: false, message: 'Network error', error: err };
    }
}


export const updateEmployeeById = async (id, formData) => {
    try {
        const url = `${BASE_URL}/api/employees/${id}`;
        const options = {
            method: 'PUT',
            body: formData
        };
        const response = await fetch(url, options);
        return await response.json();
    } catch (err) {
        return { success: false, message: 'Network error', error: err };
    }
}