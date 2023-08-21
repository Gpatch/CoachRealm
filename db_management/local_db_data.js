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
          console.log('New Client data inserted successfully');
          const generatedId = result.insertId;

          tx.executeSql(
            'UPDATE users SET total_clients = ? WHERE id = ?',
            [total, userId],
            (tx, result) => {
              console.log('Total clients value for the user has been updated');
              resolve(generatedId);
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
          console.log('Error occurred while inserting clients data:', error);
          reject(error);
        },
      );
    });
  });
};

export const updateClient = async (data, userId) => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        `UPDATE clients
        SET
        email = ?,
        first_name = ?,
        last_name = ?,
        tel = ?,
        sex = ?,
        online = ?,
        total_sessions = ?,
        sessions_left = ?,
        total_earnings = ?
        WHERE
        user_id = ?;`,
        [
          data.email,
          data.first_name,
          data.last_name,
          data.tel,
          data.sex,
          data.online,
          data.total_sessions,
          data.sessions_left,
          data.total_earnings,
          data.user_id,
        ],
        (tx, result) => {
          console.log('Data for client successfully been updated!');
        },
        error => {
          console.log('Error occurred while updating client data:', error);
          reject(error);
        },
      );
    });
  });
};

export const addNewEvent = async data => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'INSERT INTO events (user_id, client_inner_id, type, custom_event, description, date, from_time, until_time) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [
          data.user_id,
          data.client_inner_id,
          data.type,
          data.custom_event,
          data.description,
          data.date,
          data.from_time,
          data.until_time,
        ],
        (tx, result) => {
          const generatedId = result.insertId;
          console.log('Event data inserted successfully for event');
          resolve(generatedId);
        },
        error => {
          console.log('Error occurred while inserting event data:', error);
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
            resolve();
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

export const getClientInfo = async clientId => {
  return new Promise((resolve, reject) => {
    const db = SQLite.openDatabase({name: 'users.db', createFromLocation: 1});
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM clients WHERE id=?',
        [clientId],
        (tx, results) => {
          const rows = results.rows;
          if (rows.length > 0) {
            resolve(rows.item(0));
          } else {
            console.log('empty');
            resolve();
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

export const getEventsInfo = async userId => {
  return new Promise((resolve, reject) => {
    const db = SQLite.openDatabase({name: 'users.db', createFromLocation: 1});
    db.transaction(tx => {
      tx.executeSql(
        `SELECT events.*, clients.first_name, clients.last_name 
        FROM events
        LEFT JOIN clients ON events.client_inner_id = clients.id
        WHERE events.user_id = ?`,
        [userId],
        (tx, results) => {
          const rows = results.rows;
          if (rows.length > 0) {
            const eventsArray = [];
            for (let i = 0; i < rows.length; i++) {
              eventsArray.push(rows.item(i));
            }
            resolve(eventsArray);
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
