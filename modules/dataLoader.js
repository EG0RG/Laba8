const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

async function fetchData(url) {
    const result = {
        data: [],
        isLoading: true,
        error: null
    };
    
    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`HTTP ошибка! Статус: ${response.status}`);
        }
        
        const data = await response.json();
        result.data = data;
        result.isLoading = false;
        
    } catch (error) {
        result.error = error.message;
        result.isLoading = false;
    }
    
    return result;
}

module.exports = {
    fetchData
};