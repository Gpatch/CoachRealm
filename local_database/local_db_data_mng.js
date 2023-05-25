import SQLite from 'react-native-sqlite-storage';

const db = SQLite.openDatabase({name: 'users.db'});

export const addNewClient = async (data, total, userId) => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'INSERT INTO clients (user_id, email, first_name, last_name, tel, sex, online, total_sessions, sessions_left, total_earnings) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [
          data.user_id,
          data.email,
          data.first_name,
          data.last_name,
          data.tel,
          data.sex,
          data.online,
          data.total_sessions,
          data.sessions_left,
          data.total_earnings,
        ],
        (tx, result) => {
          console.log('Data inserted successfully for client');

          tx.executeSql(
            'UPDATE users SET total_clients = ? WHERE id = ?',
            [total, userId],
            (tx, result) => {
              console.log('Total clients value has been updated');
              resolve();
            },
            error => {
              console.log(
                'Error occurred while updating total clients:',
                error,
              );
              reject(error);
            },
          );
        },
        error => {
          console.log('Error occurred while inserting data:', error);
          reject(error);
        },
      );
    });
  });
};

export const deleteClients = async (data, total, userId) => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      const placeholders = data.map(() => '?').join(',');
      const ids = data.map(item => item.id);
      const query = `DELETE FROM clients WHERE id IN (${placeholders})`;
      tx.executeSql(
        query,
        ids,
        (tx, result) => {
          console.log('Data deleted successfully for client');

          tx.executeSql(
            'UPDATE users SET total_clients = ? WHERE id = ?',
            [total, userId],
            (tx, result) => {
              console.log('Total clients value has been updated');
              resolve();
            },
            error => {
              console.log(
                'Error occurred while updating total clients:',
                error,
              );
              reject(error);
            },
          );
        },
        error => {
          console.log('Error occurred while inserting data:', error);
          reject(error);
        },
      );
    });
  });
};
