// API Configuration
const API_BASE_URL = 'http://localhost:8090';

// Utility function to handle API responses
const handleResponse = async (response) => {
    if (!response.ok) {
        const error = await response.json().catch(() => ({
            message: 'An unexpected error occurred'
        }));
        throw new Error(error.message || `HTTP error! status: ${response.status}`);
    }
    return response.json();
};

// API Endpoints
const API = {
    // Authentication endpoints
    auth: {
        login: async (credentials) => {
            const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(credentials)
            });
            return handleResponse(response);
        },
        signup: async (userData) => {
            const response = await fetch(`${API_BASE_URL}/api/auth/signup`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(userData)
            });
            return handleResponse(response);
        },
        logout: () => {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        }
    },

    // Food items endpoints
    food: {
        getAllItems: async () => {
            const response = await fetch(`${API_BASE_URL}/api/food-items`);
            return handleResponse(response);
        },
        getItemById: async (id) => {
            const response = await fetch(`${API_BASE_URL}/api/food-items/${id}`);
            return handleResponse(response);
        }
    },

    // Order endpoints
    orders: {
        placeOrder: async (orderData) => {
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_BASE_URL}/api/orders`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(orderData)
            });
            return handleResponse(response);
        }
    }
};

// Auth token management
const TokenManager = {
    setToken: (token) => {
        localStorage.setItem('token', token);
    },
    getToken: () => {
        return localStorage.getItem('token');
    },
    removeToken: () => {
        localStorage.removeItem('token');
    },
    isAuthenticated: () => {
        return !!localStorage.getItem('token');
    }
};