import SQLite from 'react-native-sqlite-storage';
import axios from 'axios';

export const postClientsToApi = async data => {
  try {
    const apiUrl = 'http://192.168.1.196:3000/clients/data';

    const response = await axios.post(apiUrl, data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (response.status !== 200) {
      throw new Error('Failed to post clients data to the API');
    }

    // Data posted successfully to the API
    console.log('Clients data posted successfully');
    return Promise.resolve();
  } catch (error) {
    console.error(error);
    return Promise.reject(error);
  }
};

export const postEventsToApi = async data => {
  try {
    const apiUrl = 'http://192.168.1.196:3000/events/data';

    const response = await axios.post(apiUrl, data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (response.status !== 200) {
      throw new Error('Failed to events data to the API');
    }

    // Data posted successfully to the API
    console.log('Events data posted successfully');
    return Promise.resolve();
  } catch (error) {
    console.error(error);
    return Promise.reject(error);
  }
};

export const postUpdatedClientToApi = async data => {
  try {
    const apiUrl = 'http://192.168.1.196:3000/clients/updateclient';

    const response = await axios.post(apiUrl, data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (response.status !== 200) {
      throw new Error('Failed to post data to the API');
    }

    // Data posted successfully to the API
    console.log('Updated client data posted successfully');
    return Promise.resolve();
  } catch (error) {
    console.error(error);
    return Promise.reject(error);
  }
};

export const postDeleteClientsToApi = async data => {
  try {
    const apiUrl = 'http://192.168.1.196:3000/clients/delete';

    const response = await axios.post(apiUrl, data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (response.status !== 200) {
      throw new Error('Failed to post data to the API');
    }

    // Data posted successfully to the API
    console.log('Clients delete request posted successfully');
    return Promise.resolve();
  } catch (error) {
    console.error(error);
    return Promise.reject(error);
  }
};

export const postUpdateUserToApi = async data => {
  try {
    const apiUrl = 'http://192.168.1.196:3000/clients/updateuser';

    const response = await axios.post(apiUrl, data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (response.status !== 200) {
      throw new Error('Failed to post data to the API');
    }

    // Data posted successfully to the API
    console.log('Client update request posted successfully');
    return Promise.resolve();
  } catch (error) {
    console.error(error);
    return Promise.reject(error);
  }
};

export const uploadDataUsers = async () => {
  const db = SQLite.openDatabase({name: 'users.db'});
  return new Promise((resolve, reject) => {
    axios
      .get('http://192.168.1.196:3000/users')
      .then(response => {
        const data = response.data;
        const query = `INSERT INTO users (id, email, password, first_name, last_name, org_name, tel, total_clients) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
        const values = data.map(client => [
          client.id,
          client.email,
          client.password,
          client.first_name,
          client.last_name,
          client.org_name,
          client.tel,
          client.total_clients,
        ]);
        db.transaction(tx => {
          values.forEach(user => {
            tx.executeSql(
              query,
              user,
              () => {
                console.log('User data from api inserted successfully');
              },
              error => {
                console.log(
                  'Error occurred while inserting users data:',
                  error,
                );
                reject(error);
              },
            );
          });
        });
        resolve();
      })
      .catch(error => {
        console.log('Error occurred while fetching data:', error);
        reject(error);
      });
  });
};

export const uploadDataClients = async () => {
  const db = SQLite.openDatabase({name: 'users.db'});

  try {
    const response = await axios.get('http://192.168.1.196:3000/clients');
    const data = response.data;

    await new Promise((resolve, reject) => {
      console.log(data);
      if (data.length === 0) {
        console.log('Clients data from API was empty!');
        resolve();
      }
      db.transaction(
        tx => {
          const placeholders = data
            .map(() => '(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
            .join(', ');

          const values = data.flatMap(client => [
            client.user_id,
            client.email,
            client.first_name,
            client.last_name,
            client.tel,
            client.sex,
            client.online,
            client.total_sessions,
            client.sessions_left,
            client.total_earnings,
          ]);

          const query = `INSERT INTO clients (user_id, email, first_name, last_name, tel, sex, online, total_sessions, sessions_left, total_earnings) VALUES ${placeholders}`;

          tx.executeSql(
            query,
            values,
            () => {
              console.log('Clients data from API inserted successfully');
            },
            error => {
              console.log('Error occurred while inserting data:', error);
              reject(error);
            },
          );
        },
        error => {
          console.log('Transaction error:', error);
          reject(error);
        },
        () => {
          resolve();
        },
      );
    });
  } catch (error) {
    console.log('Error occurred:', error);
    throw error;
  }
};

export const uploadDataEvents = async () => {
  const db = SQLite.openDatabase({name: 'users.db'});
  return new Promise((resolve, reject) => {
    axios
      .get('http://192.168.1.196:3000/events')
      .then(response => {
        const data = response.data;
        db.transaction(tx => {
          data.forEach(event => {
            tx.executeSql(
              'INSERT INTO events (id, user_id, title, type, custom_event,  description, date, from_time, until_time) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
              [
                event.inner_id,
                event.user_id,
                event.title,
                event.type,
                event.custom_event,
                event.description,
                event.date,
                event.from_time,
                event.until_time,
              ],
              () => {
                console.log('Events data from api inserted successfully');
              },
              error => {
                console.log(
                  'Error occurred while inserting events data:',
                  error,
                );
                reject(error);
              },
            );
          });
        });
        resolve();
      })
      .catch(error => {
        console.log('Error occurred while fetching data:', error);
        reject(error);
      });
  });
};
