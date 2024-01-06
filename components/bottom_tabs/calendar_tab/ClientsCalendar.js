import React, {useState, useCallback, useEffect, useContext} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import {
  ExpandableCalendar,
  AgendaList,
  CalendarProvider,
} from 'react-native-calendars';
import EventOptionsModal from './ChooseEvent';
import {getClientInfo} from '../../../db_management/local_db_data';
import DataContext from '../../DataContext';

const AgendaItem = ({item}) => {
  const convertDateToTime = date => {
    const processedDate = new Date(date);
    const timeString = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    }).format(processedDate);
    return timeString;
  };

  return (
    <TouchableOpacity
      style={styles.item}
      onPress={() => {
        console.log('pressed');
      }}>
      <View style={styles.timeContainer}>
        <Text style={styles.itemHourText}>
          {convertDateToTime(item.from_time)}
        </Text>
        <Text style={styles.itemHourText}>
          {convertDateToTime(item.until_time)}
        </Text>
      </View>
      <View style={styles.contentContainer}>
        <Text style={styles.itemTitleText}>{item.title}</Text>
        <Text style={styles.itemDescrText}>
          Description: {item.description}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const ClientsCalendar = React.memo(() => {
  const [modalVisible, setModalVisible] = useState(false);
  const {events, setEvents} = useContext(DataContext);

  // Function to render each item in the agenda
  const renderAgendaItem = useCallback(({item}) => {
    return <AgendaItem item={item} />;
  }, []);

  const openModal = () => {
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };

  const removedPastEvents = () => {
    const filteredEvents = events.filter(
      event => new Date(event.title) >= new Date(),
    );
    setEvents(filteredEvents);
  };

  // useEffect(() => {
  //   console.log(JSON.stringify(events));
  //   console.log(new Date());
  //   removedPastEvents();
  // }, []);

  return (
    <View style={styles.container}>
      <EventOptionsModal
        visible={modalVisible}
        closeModal={closeModal}
        openModal={openModal}
      />

      <CalendarProvider date={new Date()} showTodayButton>
        <ExpandableCalendar firstDay={1} />
        <AgendaList
          sections={events}
          renderItem={renderAgendaItem}
          sectionStyle={styles.section}
          dayFormat={'ddd, MMM dd'}
          viewOffset={40}
        />
      </CalendarProvider>
      <TouchableOpacity style={styles.addButtonContainer} onPress={openModal}>
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
    marginBottom: 120,
  },

  itemTitle: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  section: {
    marginHorizontal: 10,
    backgroundColor: '#rgba(194, 121, 164, 1)',
    color: 'black',
    //textTransform: 'capitalize',
  },
  itemHourText: {
    color: 'black',
    marginVertical: 5,
  },
  itemTitleText: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 16,
  },
  itemDescrText: {
    marginTop: 10,
    color: 'grey',
  },
  addButtonContainer: {
    position: 'absolute',
    bottom: 40,
    right: 20,
    backgroundColor: '#634ed2',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 26,
    color: 'white',
  },
  item: {
    flexDirection: 'row', // Arrange children horizontally
    padding: 10,
    backgroundColor: 'white',
    marginHorizontal: 10,
    marginBottom: 10,
    shadowColor: '#c279a4',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.5,
    shadowRadius: 20,
  },
  timeContainer: {
    flex: 1, // Take 1/3 of the row's width
    marginRight: 10,
    alignItems: 'center', // Center children horizontally
  },
  contentContainer: {
    flex: 2,
  },
  emptyItem: {
    paddingLeft: 20,
    height: 52,
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'lightgrey',
  },
  emptyItemText: {
    color: 'lightgrey',
    fontSize: 14,
  },
});

export default ClientsCalendar;
