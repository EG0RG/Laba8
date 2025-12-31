const fs = require('fs').promises;
const path = require('path');

async function writeFileAsync(filePath, content) {
    try {
        await fs.writeFile(filePath, content, 'utf8');
        return true;
    } catch (error) {
        return false;
    }
}

function writeFileSync(filePath, content) {
    try {
        fs.writeFileSync(filePath, content, 'utf8');
        return true;
    } catch (error) {
        return false;
    }
}

async function readFileAsync(filePath) {
    try {
        const content = await fs.readFile(filePath, 'utf8');
        return content;
    } catch (error) {
        return null;
    }
}

function readFileSync(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        return content;
    } catch (error) {
        return null;
    }
}

async function updateFileAsync(filePath, newContent) {
    try {
        await fs.writeFile(filePath, newContent, 'utf8');
        return true;
    } catch (error) {
        return false;
    }
}

function updateFileSync(filePath, newContent) {
    try {
        fs.writeFileSync(filePath, newContent, 'utf8');
        return true;
    } catch (error) {
        return false;
    }
}

async function clearFileAsync(filePath) {
    try {
        await fs.writeFile(filePath, '', 'utf8');
        return true;
    } catch (error) {
        return false;
    }
}

function clearFileSync(filePath) {
    try {
        fs.writeFileSync(filePath, '', 'utf8');
        return true;
    } catch (error) {
        return false;
    }
}

async function cleanFileAsync(filePath) {
    try {
        let content = await fs.readFile(filePath, 'utf8');
        content = content.replace(/\d+/g, '');
        content = content.toLowerCase();
        content = content.replace(/\s+/g, ' ').trim();
        await fs.writeFile(filePath, content, 'utf8');
        return true;
    } catch (error) {
        return false;
    }
}

function cleanFileSync(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        content = content.replace(/\d+/g, '');
        content = content.toLowerCase();
        content = content.replace(/\s+/g, ' ').trim();
        fs.writeFileSync(filePath, content, 'utf8');
        return true;
    } catch (error) {
        return false;
    }
}

async function copyFileAsync(sourcePath, destinationPath) {
    try {
        const content = await fs.readFile(sourcePath, 'utf8');
        await fs.writeFile(destinationPath, content, 'utf8');
        return true;
    } catch (error) {
        return false;
    }
}

function copyFileSync(sourcePath, destinationPath) {
    try {
        const content = fs.readFileSync(sourcePath, 'utf8');
        fs.writeFileSync(destinationPath, content, 'utf8');
        return true;
    } catch (error) {
        return false;
    }
}

async function createDirectoryAsync(dirPath) {
    try {
        await fs.mkdir(dirPath, { recursive: true });
        return true;
    } catch (error) {
        return false;
    }
}

function createDirectorySync(dirPath) {
    try {
        fs.mkdirSync(dirPath, { recursive: true });
        return true;
    } catch (error) {
        return false;
    }
}

async function deleteDirectoryAsync(dirPath) {
    try {
        await fs.rm(dirPath, { recursive: true, force: true });
        return true;
    } catch (error) {
        return false;
    }
}

function deleteDirectorySync(dirPath) {
    try {
        fs.rmSync(dirPath, { recursive: true, force: true });
        return true;
    } catch (error) {
        return false;
    }
}

async function getAllProjectFiles(rootDir = process.cwd()) {
    const serviceFiles = [
        'node_modules',
        '.git',
        '.env',
        '.env.*',
        '.gitignore',
        'package-lock.json'
    ];
    
    const files = [];
    
    async function scanDirectory(currentPath) {
        try {
            const items = await fs.readdir(currentPath, { withFileTypes: true });
            
            for (const item of items) {
                const fullPath = path.join(currentPath, item.name);
                const relativePath = path.relative(rootDir, fullPath);
                
                if (serviceFiles.some(serviceFile => {
                    if (serviceFile.includes('*')) {
                        const pattern = serviceFile.replace('*', '.*');
                        return new RegExp(pattern).test(item.name);
                    }
                    return item.name === serviceFile;
                })) {
                    continue;
                }
                
                if (item.isDirectory()) {
                    await scanDirectory(fullPath);
                } else {
                    files.push(relativePath);
                }
            }
        } catch (error) {
            console.error(error.message);
        }
    }
    
    await scanDirectory(rootDir);
    return files;
}

async function cleanProjectAsync(rootDir = process.cwd()) {
    const serviceFiles = [
        'node_modules',
        '.git',
        '.env',
        '.env.*',
        '.gitignore',
        'package.json',
        'package-lock.json',
        'app.js',
        'use.js'
    ];
    
    try {
        const items = await fs.readdir(rootDir, { withFileTypes: true });
        
        for (const item of items) {
            const fullPath = path.join(rootDir, item.name);
            
            if (serviceFiles.some(serviceFile => {
                if (serviceFile.includes('*')) {
                    const pattern = serviceFile.replace('*', '.*');
                    return new RegExp(pattern).test(item.name);
                }
                return item.name === serviceFile;
            })) {
                continue;
            }
            
            if (item.isDirectory()) {
                await fs.rm(fullPath, { recursive: true, force: true });
            } else {
                await fs.unlink(fullPath);
            }
        }
        
        return true;
    } catch (error) {
        return false;
    }
}

module.exports = {
    writeFileAsync,
    writeFileSync,
    readFileAsync,
    readFileSync,
    updateFileAsync,
    updateFileSync,
    clearFileAsync,
    clearFileSync,
    cleanFileAsync,
    cleanFileSync,
    copyFileAsync,
    copyFileSync,
    createDirectoryAsync,
    createDirectorySync,
    deleteDirectoryAsync,
    deleteDirectorySync,
    getAllProjectFiles,
    cleanProjectAsync
};