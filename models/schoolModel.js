const db = require('./db');

const School = {
  getAll: (callback) => {
    db.query('SELECT * FROM schools', callback);
  },

  create: (school, callback) => {
    const query = 'INSERT INTO schools (name, city, population) VALUES (?, ?, ?)';
    const values = [school.name, school.city, school.population];
    db.query(query, values, callback);
  }
};

module.exports = School;
