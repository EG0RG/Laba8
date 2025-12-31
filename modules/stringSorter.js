function sortStringsIgnoreSpaces(strings) {
    if (!Array.isArray(strings)) {
        throw new Error('Входные данные должны быть массивом строк');
    }
    
    return strings.sort((a, b) => {
        const aWithoutSpaces = a.replace(/\s+/g, '');
        const bWithoutSpaces = b.replace(/\s+/g, '');
        
        return aWithoutSpaces.toLowerCase().localeCompare(bWithoutSpaces.toLowerCase());
    });
}

module.exports = {
    sortStringsIgnoreSpaces
};