import {StyleSheet, Text, View} from 'react-native';
import {AppRegistry} from 'react-native';
import React, {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {
  uploadDataUsers,
  uploadDataClients,
  uploadDataEvents,
} from './db_management/api_calls';
import NavBar from './components/bottom_tabs/BottomTabs';
import {
  getUserInfo,
  getClientsInfo,
  getEventsInfo,
} from './db_management/local_db_data';
import {
  flushUsers,
  flushClients,
  flushEvents,
} from './db_management/local_db_flush';
import {
  createTableUsers,
  createTableClients,
  createTableEvents,
} from './db_management/local_db_create';
import {postClientsToApi} from './db_management/api_calls';
import DataContext from './components/DataContext';

AppRegistry.registerComponent('MyApp', () => App);

const App = () => {
  const [userInfo, setUserInfo] = useState({});
  const [clientsInfo, setClientsInfo] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const processDB = async () => {
      try {
        await flushUsers();
        await flushClients();
        await flushEvents();
        await createTableUsers();
        await createTableClients();
        await createTableEvents();
        await uploadDataUsers();
        await uploadDataClients();
        await uploadDataEvents();
        const usersRes = await getUserInfo(1);
        const clientsRes = await getClientsInfo(1);
        const eventsRes = await getEventsInfo(1);
        setUserInfo(usersRes);
        setClientsInfo(clientsRes);
        setEvents(eventsRes);
        setLoading(false);
        console.log(JSON.stringify(eventsRes));
      } catch (error) {
        console.warn(error);
      }
    };
    processDB();
  }, []);

  if (!loading) {
    return (
      <DataContext.Provider
        value={{
          clientsInfo,
          setClientsInfo,
          userInfo,
          setUserInfo,
          events,
          setEvents,
        }}>
        <NavigationContainer>
          <NavBar />
        </NavigationContainer>
      </DataContext.Provider>
    );
  }
};

export default App;
