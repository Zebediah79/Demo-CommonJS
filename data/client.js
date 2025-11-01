const pg = require("pg");
const db = new pg.Client(process.env.DATABASE_URL);
console.log(process.env.DATABASE_URL);
module.exports = db;
