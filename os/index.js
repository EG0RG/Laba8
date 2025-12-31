const os = require('os');

function formatBytes(bytes) {
    const gb = bytes / (1024 * 1024 * 1024);
    return gb.toFixed(2) + ' GB';
}

function getOSInfo() {
    console.log('=== Информация об операционной системе ===');
    console.log('Платформа:', os.platform());
    console.log('Архитектура:', os.arch());
    console.log('Свободная память:', formatBytes(os.freemem()));
    console.log('Всего памяти:', formatBytes(os.totalmem()));
    console.log('Главная директория:', os.homedir());
    console.log('Имя хоста:', os.hostname());
    
    const networkInterfaces = os.networkInterfaces();
    let ipAddress = 'Не найдено';
    for (const interfaceName in networkInterfaces) {
        const interfaces = networkInterfaces[interfaceName];
        for (const iface of interfaces) {
            if (iface.family === 'IPv4' && !iface.internal) {
                ipAddress = iface.address;
                break;
            }
        }
    }
    console.log('IP адрес:', ipAddress);
    
    return {
        platform: os.platform(),
        freeMemory: os.freemem(),
        totalMemory: os.totalmem(),
        homeDir: os.homedir(),
        hostname: os.hostname(),
        network: ipAddress
    };
}

function checkFreeMemory() {
    const freeMemoryGB = os.freemem() / (1024 * 1024 * 1024);
    console.log('=== Проверка свободной памяти ===');
    console.log('Свободно памяти:', freeMemoryGB.toFixed(2), 'GB');
    console.log('Требуется: 4 GB');
    
    if (freeMemoryGB >= 4) {
        console.log('Памяти достаточно (больше 4GB)');
        return true;
    } else {
        console.log('Недостаточно памяти (меньше 4GB)');
        return false;
    }
}

function getOSInfoWithAccess() {
    const mode = process.env.MODE || 'user';
    
    console.log('=== Проверка доступа ===');
    console.log('Текущий режим:', mode);
    
    if (mode === 'admin') {
        console.log('Доступ разрешен (режим admin)');
        return getOSInfo();
    } else {
        console.log('Доступ запрещен. Требуется режим admin');
        console.log('Текущий режим:', mode);
        return null;
    }
}

module.exports = {
    getOSInfo,
    checkFreeMemory,
    getOSInfoWithAccess
};