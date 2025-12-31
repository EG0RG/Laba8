require('dotenv').config();

console.log('=== Информация из .env ===');
console.log('Имя:', process.env.NAME);
console.log('Фамилия:', process.env.SURNAME);
console.log('Группа:', process.env.GROUP);
console.log('Номер по списку:', process.env.NUMBER);
console.log('Режим доступа:', process.env.MODE);

console.log('=== Текущий режим работы ===');
if (process.env.NODE_ENV === 'production') {
    console.log('Режим: PRODUCTION');
    require('dotenv').config({ path: '.env.production' });
} else if (process.env.NODE_ENV === 'domain') {
    console.log('Режим: DOMAIN');
    require('dotenv').config({ path: '.env.domain' });
} else {
    console.log('Режим: DEVELOPMENT');
    require('dotenv').config({ path: '.env.development' });
}

console.log('MODE:', process.env.MODE);

const os = require('./os');

console.log('\n=== Тестирование OS модуля ===');
os.checkFreeMemory();

console.log('\n=== Проверка доступа к OS информации ===');
os.getOSInfoWithAccess();

async function testBcrypt() {
    console.log('\n=== Тестирование bcrypt ===');
    const bcrypt = require('bcrypt');
    const passwords = Array(13).fill(null).map((_, i) => `password${i + 1}`);
    const saltRounds = 10;
    
    const startTime = Date.now();
    
    for (let i = 0; i < passwords.length; i++) {
        const passwordStartTime = Date.now();
        const hash = await bcrypt.hash(passwords[i], saltRounds);
        const passwordEndTime = Date.now();
        const passwordTime = passwordEndTime - passwordStartTime;
        
        console.log(`Пароль ${i + 1}: ${passwordTime}ms`);
    }
    
    const totalTime = Date.now() - startTime;
    console.log(`Общее время: ${totalTime}ms`);
    console.log('Среднее время на пароль:', (totalTime / passwords.length).toFixed(2), 'ms');
    
    console.log('\nВывод о времени:');
    console.log('Время шифрования каждого пароля примерно одинаковое, так как используется одинаковая сложность (saltRounds = 10)');
    console.log('Небольшие различия во времени могут быть вызваны нагрузкой на процессор в момент выполнения');
}

testBcrypt();