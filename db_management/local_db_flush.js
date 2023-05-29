import SQLite from 'react-native-sqlite-storage';

export const flushUsers = async () => {
  const db = SQLite.openDatabase({name: 'users.db'});
  return new Promise((resolve, reject) => {
    db.transaction(
      tx => {
        tx.executeSql(
          'DROP TABLE IF EXISTS users',
          [],
          (tx, results) => {
            console.log('Users deleted successfully');
            resolve();
          },
          (tx, error) => {
            console.log('Error occurred while deleting users:', error);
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

export const flushClients = async () => {
  const db = SQLite.openDatabase({name: 'users.db'});
  return new Promise((resolve, reject) => {
    db.transaction(
      tx => {
        tx.executeSql(
          'DROP TABLE IF EXISTS clients',
          [],
          (tx, results) => {
            console.log('Clients deleted successfully');
            resolve();
          },
          (tx, error) => {
            console.log('Error occurred while deleting users:', error);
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

export const flushEvents = async () => {
  const db = SQLite.openDatabase({name: 'users.db'});
  return new Promise((resolve, reject) => {
    db.transaction(
      tx => {
        tx.executeSql(
          'DROP TABLE IF EXISTS events',
          [],
          (tx, results) => {
            console.log('Events deleted successfully');
            resolve();
          },
          (tx, error) => {
            console.log('Error occurred while deleting events:', error);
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
