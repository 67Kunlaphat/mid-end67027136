import Database from 'better-sqlite3';

async function initializeDatabase() {
    const option = { verbose: console.log };
    const db = new Database('mid.db',option);
    return db;
}

const db = await initializeDatabase();

export default db;