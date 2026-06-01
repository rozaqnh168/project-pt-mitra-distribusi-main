const mysql = require('mysql2');
require('dotenv').config();

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    authPlugins: {
        mysql_native_password: () => () => process.env.DB_PASSWORD
    }
});

connection.connect((err) => {
    if (err) {
        console.log('Database gagal terkoneksi');
        console.log(err);
    } else {
        console.log('Database berhasil terkoneksi');
    }
});

module.exports = connection;