const API_BASE = '/api';

export const getMarketPrices = async () => {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE}/market`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (!response.ok) throw new Error('Failed to fetch market prices');
        return await response.json();
    } catch (error) {
        console.error('Market API Error:', error);
        return [];
    }
};

export const getSchemes = async () => {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE}/schemes`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (!response.ok) throw new Error('Failed to fetch schemes');
        return await response.json();
    } catch (error) {
        console.error('Scheme API Error:', error);
        return [];
    }
};

export const getFieldStatus = async (userId) => {
    // Determine which endpoint to use based on landRoutes.js
    // landRoutes has GET /api/land (getLandRecords) which uses req.user.id
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE}/land`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (!response.ok) throw new Error('Failed to fetch land records');
        return await response.json();
    } catch (error) {
        console.error('Land API Error:', error);
        return [];
    }
};
