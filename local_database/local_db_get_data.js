import SQLite from 'react-native-sqlite-storage';

export const getUserInfo = async userId => {
  return new Promise((resolve, reject) => {
    const db = SQLite.openDatabase({name: 'users.db', createFromLocation: 1});
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM users WHERE id=?',
        [userId],
        (tx, results) => {
          const rows = results.rows;
          if (rows.length > 0) {
            resolve(rows.item(0));
          } else {
            console.log('empty');
          }
        },
        error => {
          console.log('Error selecting user:', error);
          reject(error);
        },
      );
    });
  });
};

export const getClientsInfo = async userId => {
  return new Promise((resolve, reject) => {
    const db = SQLite.openDatabase({name: 'users.db', createFromLocation: 1});
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM clients WHERE user_id=?',
        [userId],
        (tx, results) => {
          const rows = results.rows;
          if (rows.length > 0) {
            const clientsArray = [];
            for (let i = 0; i < rows.length; i++) {
              clientsArray.push(rows.item(i));
            }
            resolve(clientsArray);
          } else {
            console.log('empty');
            resolve([]);
          }
        },
        error => {
          console.log('Error selecting user:', error);
          reject(error);
        },
      );
    });
  });
};

export const getMaxClientId = async () => {
  return new Promise((resolve, reject) => {
    const db = SQLite.openDatabase({
      name: 'users.db',
      createFromLocation: 1,
    });
    db.transaction(tx => {
      tx.executeSql(
        'SELECT MAX(id) as maxId FROM clients',
        [],
        (tx, results) => {
          const rows = results.rows;
          if (rows.length > 0) {
            const maxId = results.rows.item(0).maxId;
            resolve(maxId);
          } else {
            resolve(-1);
          }
        },
        error => {
          console.log('Error retrieving max client ID:', error);
          reject(error);
        },
      );
    });
  });
};
