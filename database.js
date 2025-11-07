
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');

const DBSOURCE = 'db.sqlite';

const db = new sqlite3.Database(DBSOURCE, (err) => {
  if (err) {
    console.error(err.message);
    throw err;
  } else {
    console.log('Connected to the SQLite database.');
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      password_hash TEXT
    )`, (err) => {
      if (err) {
        // Table already created
      } else {
        // Table just created, creating a new user
        const saltRounds = 10;
        bcrypt.hash('password123', saltRounds, (err, hash) => {
          if (err) {
            console.error('Error hashing password:', err);
          } else {
            db.run('INSERT INTO users (username, password_hash) VALUES (?, ?)', ['testuser', hash], (insertErr) => {
              if (insertErr) {
                console.error('Error inserting default user:', insertErr.message);
              }
            });
          }
        });
      }
    });
  }
});

module.exports = db;
