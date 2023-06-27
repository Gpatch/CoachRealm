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
  WeekCalendar,
} from 'react-native-calendars';
import moment from 'moment';
import EventOptionsModal from './ChooseEvent';
import {getClientInfo} from '../../../db_management/local_db_data';
import DataContext from '../../DataContext';

const AgendaItem = ({item}) => {
  return (
    <TouchableOpacity style={styles.item}>
      <View>
        <Text style={styles.itemHourText}>{item.from_time}</Text>
        <Text style={styles.itemDurationText}>{item.until_time}</Text>
      </View>
      <Text style={styles.itemTitleText}>{item.title}</Text>
    </TouchableOpacity>
  );
};

const ClientsCalendar = React.memo(() => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [eventsData, setEventsData] = useState([]);
  const {events} = useContext(DataContext);
  const [loading, setLoading] = useState(true);

  //Convert raw data entry from db to format for the calendar
  const convertToEventDataEntry = async data => {
    let type;
    switch (data.type) {
      case 0:
        type = 'Session';
        break;
      case 1:
        type = 'Consultation';
        break;
      default:
        type = 'Other';
        break;
    }
    const retrieved_client = await getClientInfo(data.client_id);
    const constructed_title = `${type}: ${retrieved_client.first_name} ${retrieved_client.last_name}`;

    const final = {
      title: data.date,
      data: [
        {
          from_time: data.from_time,
          until_time: data.until_time,
          title: constructed_title,
        },
      ],
    };
    return final;
  };

  //Appends a single data entry to events
  const appendNewEvent = useCallback(
    async event => {
      if (Array.isArray(eventsData) && eventsData.length > 0) {
        const foundItem = eventsData.find(item => item.title === event.title);

        if (foundItem) {
          foundItem.data.push(event.data[0]);
          console.log('found item: ' + JSON.stringify(foundItem));
        } else {
          setEventsData(prevEvents => [
            ...prevEvents,
            {
              title: event.title,
              data: event.data,
            },
          ]);
        }
      } else {
        setEventsData([
          {
            title: event.title,
            data: event.data,
          },
        ]);
      }
    },
    [eventsData],
  );

  //Convert every entry in the array of raw events data from db to format for the calendar
  const convertRawEventsToData = useCallback(
    async rawData => {
      for (const rawEntry of rawData) {
        const convertedEntry = await convertToEventDataEntry(rawEntry);
        await appendNewEvent(convertedEntry);
      }
    },
    [appendNewEvent],
  );

  useEffect(() => {
    const processEvents = async () => {
      try {
        //console.log(JSON.stringify(events));
        await convertRawEventsToData(events);
        setLoading(false);
      } catch (error) {
        console.warn(error);
      }
    };
    processEvents();
    console.log('result: ' + JSON.stringify(eventsData));
  }, [convertRawEventsToData, eventsData, events]);

  // const events = [
  //   {
  //     title: '2023-05-29',
  //     data: [
  //       {from_time: '19:00', until_time: '20:00', title: 'Session: Gleb Orlov'},
  //       {
  //         from_time: '20:00',
  //         until_time: '21:00',
  //         title: 'Session: Morgan Martin',
  //       },
  //     ],
  //   },
  //   {
  //     title: '2023-05-30',
  //     data: [
  //       {from_time: '19:00', until_time: '20:00', title: 'Session: Gleb Orlov'},
  //       {
  //         from_time: '20:00',
  //         until_time: '21:00',
  //         title: 'Session: Morgan Martin',
  //       },
  //     ],
  //   },
  // ];

  // Function to render each item in the agenda
  const renderAgendaItem = useCallback(({item}) => {
    return <AgendaItem item={item} />;
  }, []);

  // Function to handle date press
  const handleDatePress = date => {
    console.log('Clicked date:', date.dateString);
    console.log('EVENTS' + JSON.stringify(eventsData));
    setSelectedDate(date.dateString);
    openModal();
    // Perform your action here based on the clicked date
  };

  // Calculate the maximum height for the Agenda
  const windowHeight = Dimensions.get('window').height;
  const maxAgendaHeight = windowHeight - 100; // Adjust the value as needed

  const openModal = () => {
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };

  if (!loading) {
    return (
      <View style={styles.container}>
        <EventOptionsModal
          visible={modalVisible}
          closeModal={closeModal}
          openModal={openModal}
          date={selectedDate}
        />

        <CalendarProvider date={'2023-05-31'} showTodayButton>
          <ExpandableCalendar firstDay={1} onDayPress={handleDatePress} />
          <AgendaList
            sections={eventsData}
            renderItem={renderAgendaItem}
            // scrollToNextEvent
            sectionStyle={styles.section}
            dayFormat={'yyyy-MM-dd'}
          />
        </CalendarProvider>
      </View>
    );
  }
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
    marginBottom: 120,
  },
  itemContainer: {
    marginTop: 10,
    marginRight: 10,
    width: 300,
    padding: 10,
    backgroundColor: 'lightgray',
    borderRadius: 5,
    marginBottom: 10,
  },
  itemTitle: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  section: {
    backgroundColor: 'grey',
    color: 'white',
    textTransform: 'capitalize',
  },
  itemHourText: {
    color: 'black',
  },
  itemDurationText: {
    color: 'grey',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
  itemTitleText: {
    color: 'black',
    marginLeft: 16,
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default ClientsCalendar;
