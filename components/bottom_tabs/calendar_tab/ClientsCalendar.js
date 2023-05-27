import React, {useState} from 'react';
import {View, Text, StyleSheet, Dimensions} from 'react-native';
import {Agenda} from 'react-native-calendars';
import moment from 'moment';
import EventOptionsModal from './ChooseEvent';

const ClientsCalendar = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  // Dummy data for events
  const events = {
    '2023-05-28': [{title: 'Event 4'}],
    '2023-05-29': [{title: 'Event 5'}],
    '2023-05-30': [{title: 'Event 10'}],
  };

  // Function to render each item in the agenda
  const renderAgendaItem = item => {
    if (Array.isArray(item)) {
      return item.map((event, index) => (
        <View key={index} style={styles.itemContainer}>
          <Text style={styles.itemTitle}>{event.title}</Text>
        </View>
      ));
    } else {
      return (
        <View style={styles.itemContainer}>
          <Text style={styles.itemTitle}>{item.title}</Text>
        </View>
      );
    }
  };

  // Function to handle date press
  const handleDatePress = date => {
    console.log('Clicked date:', date.dateString);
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

  return (
    <View style={styles.container}>
      <EventOptionsModal
        visible={modalVisible}
        closeModal={closeModal}
        openModal={openModal}
        date={selectedDate}
      />
      {/* Agenda */}
      <Agenda
        items={events}
        renderItem={renderAgendaItem}
        minDate={moment().format('YYYY-MM-DD')}
        onDayPress={handleDatePress}
        showClosingKnob={true}
      />
    </View>
  );
};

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
});

export default ClientsCalendar;
