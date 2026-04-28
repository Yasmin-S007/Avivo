const db = require('../config/db');

const User = {
    getAll: async () => {
        const [rows] = await db.query('SELECT * FROM users');
        return rows;
    },
    // We only need GET as per requirements, but good to have a pattern
};

module.exports = User;
