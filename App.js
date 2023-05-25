import {StyleSheet, Text, View} from 'react-native';
import {AppRegistry} from 'react-native';
import React, {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {uploadDataUsers, uploadDataClients} from './db_management/api_calls';
import NavBar from './components/bottom_tabs/BottomTabs';
import {getUserInfo, getClientsInfo} from './db_management/local_db_data';
import {flushUsers, flushClients} from './db_management/local_db_flush';
import {
  createTableUsers,
  createTableClients,
} from './db_management/local_db_create';
import {postClientsToApi} from './db_management/api_calls';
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
