const path = require('path');
require('dotenv').config({ path: path.resolve('D:/2025/HTTTQL/HTTTQL-main/be', '.env') });

console.log('DB_USER =', process.env.DB_USER);
console.log('DB_PASSWORD =', process.env.DB_PASSWORD);
