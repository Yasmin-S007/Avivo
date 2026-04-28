const mysql = require('mysql2/promise');
const axios = require('axios');
require('dotenv').config();

const initDB = async () => {
    let connection;
    try {
        // Connect without database selected
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
        });

        console.log('Connected to MySQL server.');

        // Create database
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;`);
        console.log(`Database ${process.env.DB_NAME} ensured.`);

        // Use database
        await connection.query(`USE \`${process.env.DB_NAME}\`;`);

        // Create table
        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS users (
                id INT PRIMARY KEY AUTO_INCREMENT,
                first_name VARCHAR(255),
                last_name VARCHAR(255),
                company_name VARCHAR(255),
                role VARCHAR(255),
                country VARCHAR(255)
            );
        `;
        await connection.query(createTableQuery);
        console.log('Users table ensured.');

        // Check if table is empty
        const [rows] = await connection.query('SELECT COUNT(*) as count FROM users');
        if (rows[0].count === 0) {
            console.log('Seeding data from dummyjson.com...');
            const response = await axios.get('https://dummyjson.com/users');
            const users = response.data.users;

            const insertQuery = `
                INSERT INTO users (first_name, last_name, company_name, role, country)
                VALUES ?
            `;

            const values = users.map(user => [
                user.firstName,
                user.lastName,
                user.company.name,
                user.company.title,
                user.address.country
            ]);

            await connection.query(insertQuery, [values]);
            console.log(`${users.length} users seeded.`);
        } else {
            console.log('Table already contains data. Skipping seed.');
        }

    } catch (error) {
        console.error('Error initializing database:', error);
    } finally {
        if (connection) await connection.end();
        process.exit();
    }
};

initDB();
