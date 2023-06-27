import SQLite from 'react-native-sqlite-storage';

export const createTableUsers = async () => {
  const db = SQLite.openDatabase({name: 'users.db'});
  return new Promise((resolve, reject) => {
    db.transaction(
      tx => {
        tx.executeSql(
          'CREATE TABLE IF NOT EXISTS users (id INTEGER, email VARCHAR(100), password VARCHAR(100), first_name VARCHAR(50), last_name varchar(50), org_name VARCHAR(100), tel VARCHAR(50), total_clients INTEGER )',
          [],
          (tx, results) => {
            console.log('Table created successfully');
            resolve();
          },
          error => {
            console.log('Error occurred while creating the table:', error);
            reject(error);
          },
        );
      },
      () => {
        db.close(); // Close the database connection
      },
    );
  });
};

export const createTableClients = async () => {
  const db = SQLite.openDatabase({name: 'users.db'});
  return new Promise((resolve, reject) => {
    db.transaction(
      tx => {
        tx.executeSql(
          'CREATE TABLE IF NOT EXISTS clients (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, email VARCHAR(100), first_name VARCHAR(50), last_name varchar(50), tel VARCHAR(50), sex BOOLEAN, online BOOLEAN, total_sessions INTEGER, sessions_left INTEGER, total_earnings DECIMAL, FOREIGN KEY (user_id) REFERENCES users(id))',
          [],
          (tx, results) => {
            console.log('Table created successfully');
            resolve();
          },
          error => {
            console.log('Error occurred while creating the table:', error);
            reject(error);
          },
        );
      },
      () => {
        db.close(); // Close the database connection
      },
    );
  });
};

export const createTableEvents = async () => {
  const db = SQLite.openDatabase({name: 'users.db'});
  return new Promise((resolve, reject) => {
    db.transaction(
      tx => {
        tx.executeSql(
          'CREATE TABLE IF NOT EXISTS events (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, client_id INTEGER NOT NULL, type INTEGER, description TEXT, date VARCHAR(50), from_time VARCHAR(50), until_time VARCHAR(50), FOREIGN KEY (user_id) REFERENCES users(id), FOREIGN KEY (client_id) REFERENCES clients(id))',
          [],
          (tx, results) => {
            console.log('Table created successfully');
            resolve();
          },
          error => {
            console.log('Error occurred while creating the table:', error);
            reject(error);
          },
        );
      },
      () => {
        db.close(); // Close the database connection
      },
    );
  });
};
