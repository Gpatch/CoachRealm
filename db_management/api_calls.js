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
      throw new Error('Failed to post data to the API');
    }

    // Data posted successfully to the API
    console.log('Data posted successfully');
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
    console.log('Data posted successfully');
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
    console.log('Data posted successfully');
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
        db.transaction(tx => {
          data.forEach(user => {
            tx.executeSql(
              'INSERT INTO users (id, email, password, first_name, last_name, org_name, tel, total_clients) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
              [
                user.id,
                user.email,
                user.password,
                user.first_name,
                user.last_name,
                user.org_name,
                user.tel,
                user.total_clients,
              ],
              () => {
                console.log('User data from api inserted successfully');
              },
              error => {
                console.log('Error occurred while inserting data:', error);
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
  return new Promise((resolve, reject) => {
    axios
      .get('http://192.168.1.196:3000/clients')
      .then(response => {
        const data = response.data;
        db.transaction(tx => {
          data.forEach(client => {
            tx.executeSql(
              'INSERT INTO clients (id ,user_id, email, first_name, last_name, tel, sex, online, total_sessions, sessions_left, total_earnings) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
              [
                client.internal_id,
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
              ],
              () => {
                console.log('Clients data from api inserted successfully');
              },
              error => {
                console.log('Error occurred while inserting data:', error);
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
              'INSERT INTO events (id, user_id, client_id, type, description, date, from_time, until_time) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
              [
                event.internal_id,
                event.user_id,
                event.client_internal_id,
                event.type,
                event.description,
                event.date,
                event.from_time,
                event.until_time,
              ],
              () => {
                console.log('Events data from api inserted successfully');
              },
              error => {
                console.log('Error occurred while inserting data:', error);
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
