require('dotenv').config();
const fsModule = require('./modules/fileSystem');
const dataLoader = require('./modules/dataLoader');
const stringSorter = require('./modules/stringSorter');

async function main() {
    console.log('=== Использование кастомных модулей ===');
    
    try {
        console.log('\n1. Загрузка пользователей с JSONPlaceholder');
        const usersData = await dataLoader.fetchData('https://jsonplaceholder.typicode.com/users');
        
        if (usersData.error) {
            console.log('Ошибка загрузки:', usersData.error);
            return;
        }
        
        console.log('Пользователей загружено:', usersData.data.length);
        
        console.log('\n2. Сортировка имен пользователей');
        const userNames = usersData.data.map(user => user.name);
        const sortedNames = stringSorter.sortStringsIgnoreSpaces(userNames);
        
        console.log('Первые 5 отсортированных имен:');
        sortedNames.slice(0, 5).forEach((name, index) => {
            console.log(`${index + 1}. ${name}`);
        });
        
        console.log('\n3. Создание структуры папок и файлов');
        
        await fsModule.createDirectoryAsync('users');
        
        const namesContent = usersData.data.map(user => user.name).join('\n');
        const emailsContent = usersData.data.map(user => user.email).join('\n');
        
        await fsModule.writeFileAsync('users/names.txt', namesContent);
        await fsModule.writeFileAsync('users/emails.txt', emailsContent);
        
        console.log('Файлы созданы:');
        console.log('- users/names.txt');
        console.log('- users/emails.txt');
        
        const namesFileContent = await fsModule.readFileAsync('users/names.txt');
        const emailsFileContent = await fsModule.readFileAsync('users/emails.txt');
        
        console.log('\n4. Проверка содержимого файлов:');
        console.log('Имен в names.txt:', namesFileContent.split('\n').length);
        console.log('Почт в emails.txt:', emailsFileContent.split('\n').length);
        
        console.log('\n=== Задание выполнено успешно ===');
        
    } catch (error) {
        console.log('Ошибка:', error.message);
    }
}

main();