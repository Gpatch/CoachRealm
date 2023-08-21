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
import {sortByDate, sortByTime} from './helpers/events_sorting';
import DataContext from './components/DataContext';

AppRegistry.registerComponent('MyApp', () => App);

const App = () => {
  const [userInfo, setUserInfo] = useState({});
  const [clientsInfo, setClientsInfo] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  //Convert raw data entry to format for the calendar
  const transformRawEvent = rawEvent => {
    let type;
    let constructed_title;
    switch (rawEvent.type) {
      case 0:
        type = 'Session';
        break;
      case 1:
        type = 'Other';
        break;
    }

    if (type === 'Session') {
      constructed_title = `${type}: ${rawEvent.first_name} ${rawEvent.last_name}`;
    } else {
      constructed_title = `${rawEvent.custom_event}`;
    }

    const final = {
      title: rawEvent.date,
      data: [
        {
          from_time: rawEvent.from_time,
          until_time: rawEvent.until_time,
          title: constructed_title,
          description: rawEvent.description,
        },
      ],
    };
    return final;
  };

  //Appends a new event of transformed format to events ready for agenda
  const appendNewEvent = (eventsArray, event) => {
    if (eventsArray.length > 0) {
      const foundItem = eventsArray.find(item => item.title === event.title);
      if (foundItem) {
        foundItem.data.push(event.data[0]);
        const sortedDateEvents = sortByDate(eventsArray);
        const sortedEvents = sortByTime(sortedDateEvents, foundItem);
        return sortedEvents;
      } else {
        const updatedEvents = [
          ...events,
          {title: event.title, data: event.data},
        ];
        const sortedEvents = sortByDate(updatedEvents);
        return sortedEvents;
      }
    } else {
      return [event];
    }
  };

  const convertAllEvents = rawEvents => {
    let eventsArray = [];
    rawEvents.forEach(event => {
      let transformedEvent = transformRawEvent(event);
      console.log('single trans: ' + JSON.stringify(transformedEvent));
      eventsArray = appendNewEvent(eventsArray, transformedEvent);
    });
    return eventsArray;
  };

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
        const transEvents = convertAllEvents(eventsRes);
        setEvents(transEvents);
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
