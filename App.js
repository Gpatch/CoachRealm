import {StyleSheet, Text, View} from 'react-native';
import {AppRegistry} from 'react-native';
import React, {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {
  uploadDataUsers,
  uploadDataClients,
} from './local_database/local_db_upload';
import NavBar from './components/NavBar';
import {getUserInfo, getClientsInfo} from './local_database/local_db_get_data';
import {flushUsers, flushClients} from './local_database/local_db_delete';
import {
  createTableUsers,
  createTableClients,
} from './local_database/local_db_create';
import {postClientsToApi} from './local_database/db_post';
import DataContext from './components/DataContext';

AppRegistry.registerComponent('MyApp', () => App);

const App = () => {
  const [userInfo, setUserInfo] = useState({});
  const [clientsInfo, setClientsInfo] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const processDB = async () => {
      try {
        await flushUsers();
        await flushClients();
        await createTableUsers();
        await createTableClients();
        await uploadDataUsers();
        await uploadDataClients();
        const usersRes = await getUserInfo(1);
        const clientsRes = await getClientsInfo(1);
        console.log(clientsRes);
        setUserInfo(usersRes);
        setClientsInfo(clientsRes);
        setLoading(false);
      } catch (error) {
        console.warn(error);
      }
    };
    processDB();
  }, []);

  if (!loading) {
    return (
      <DataContext.Provider
        value={{clientsInfo, setClientsInfo, userInfo, setUserInfo}}>
        <NavigationContainer>
          <NavBar />
        </NavigationContainer>
      </DataContext.Provider>
    );
  }
};

export default App;
