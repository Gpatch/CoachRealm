import {ModalFadeTransition} from '@react-navigation/stack/lib/typescript/src/TransitionConfigs/TransitionPresets';
import React, {useState, useEffect, useContext} from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import {SelectList} from 'react-native-dropdown-select-list';
import DatePicker from 'react-native-date-picker';
import ClientChooseModal from './ChooseClient';
import {getClientsInfo} from '../../../db_management/local_db_data';
import DataContext from '../../DataContext';

const EventOptionsModal = ({visible, closeModal, openModal}) => {
  const [eventType, setEventType] = useState('');
  const [customEvent, setCustomEvent] = useState('');
  const [description, setDescription] = useState('');
  const [chosenClient, setChosenClient] = useState();

  const [date, setDate] = useState(new Date());
  const [fromDate, setFromDate] = useState(new Date());
  const [untilDate, setUntilDate] = useState(new Date());

  const [openFrom, setOpenFrom] = useState(false);
  const [openUntil, setOpenUntil] = useState(false);
  const [openDate, setOpenDate] = useState(false);

  const [clientMenuVisible, setClientMenuVisible] = useState(false);
  const [customEventVisible, setCustomEventVisible] = useState(false);
  const [validSubmit, setValidSubmit] = useState(false);
  const {clientsInfo, events, setEvents} = useContext(DataContext);

  const eventTypeData = [
    {key: '1', value: 'Session'},
    {key: '2', value: 'Other'},
  ];

  //Used for clients menu within select list
  const clientsData = clientsInfo.map(client => ({
    key: client,
    value: `${client.first_name} ${client.last_name}`,
  }));

  const resetStates = () => {
    setEventType('');
    setCustomEvent('');
    setDescription('');
    setChosenClient();
    setDate(new Date());
    setFromDate(new Date());
    setOpenFrom(false);
    setOpenUntil(false);
    setUntilDate(new Date());
    setClientMenuVisible(false);
    setCustomEventVisible(false);
  };

  //Sorting events for a date by time
  const sortByDate = eventsArray => {
    const sortedData = eventsArray.sort(
      (a, b) => new Date(a.title) - new Date(b.title),
    );
    return sortedData;
  };

  //Sorting events for a date by time
  const sortByTime = (eventsArray, foundItem) => {
    const sortedData = foundItem.data.sort(
      (a, b) => new Date(a.from_time) - new Date(b.from_time),
    );
    const updatedEvents = eventsArray.map(event =>
      event.title === date ? {...event, data: sortedData} : event,
    );
    return updatedEvents;
  };

  const formatDateToYYYYMMDD = d => {
    const year = d.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const constructingRawEvent = () => {
    let data;
    let formattedDate = formatDateToYYYYMMDD(date);

    if (eventType === 'Session') {
      data = {
        id: events.length + 1,
        user_id: 1,
        client_id: chosenClient.id,
        type: 0,
        custom_event: '',
        description: description,
        date: formattedDate,
        from_time: fromDate.toISOString(),
        until_time: untilDate.toISOString(),
      };
    }

    if (eventType === 'Other') {
      data = {
        id: events.length + 1,
        user_id: 1,
        client_id: -1,
        type: 1,
        custom_event: customEvent,
        description: description,
        date: formattedDate,
        from_time: fromDate.toISOString(),
        until_time: untilDate.toISOString(),
      };
    }
    return data;
  };

  //Convert raw data entry to format for the calendar
  const transformRawEvent = async (rawEvent, client) => {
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
      constructed_title = `${type}: ${client.first_name} ${client.last_name}`;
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
  const appendNewEvent = event => {
    if (events.length > 0) {
      const foundItem = events.find(item => item.title === event.title);
      if (foundItem) {
        foundItem.data.push(event.data[0]);
        const updatedEvents = [...events];
        const sortedDateEvents = sortByDate(updatedEvents);
        const sortedEvents = sortByTime(sortedDateEvents, foundItem);
        setEvents(sortedEvents);
      } else {
        const updatedEvents = [
          ...events,
          {title: event.title, data: event.data},
        ];
        const sortedEvents = sortByDate(updatedEvents);
        setEvents(sortedEvents);
      }
    } else {
      setEvents([event]);
    }
  };

  const handleSelectType = val => {
    setEventType(val);
    if (val === 'Session') {
      setCustomEventVisible(false);
      setClientMenuVisible(true);
    } else {
      setClientMenuVisible(false);
      setCustomEventVisible(true);
      setChosenClient();
    }
  };

  const handleTimeFrom = time => {
    setFromDate(new Date(time));
    setOpenFrom(false);
  };

  const handleTimeUntil = time => {
    setUntilDate(new Date(time));
    setOpenUntil(false);
  };

  const handleDate = chosenDate => {
    setDate(new Date(chosenDate));
    setOpenDate(false);
  };

  const handleCustomEvent = event => {
    setCustomEvent(event);
  };

  const submitEvent = async () => {
    const rawEvent = constructingRawEvent();
    const transformedEvent = await transformRawEvent(rawEvent, chosenClient);
    appendNewEvent(transformedEvent);
    resetStates();
    closeModal();
  };

  const handleCancel = () => {
    resetStates();
    closeModal();
  };

  useEffect(() => {
    if (eventType !== '') {
      if (
        eventType === 'Session' &&
        chosenClient !== undefined &&
        fromDate < untilDate
      ) {
        setValidSubmit(true);
      } else if (eventType === 'Other' && customEvent !== '') {
        setChosenClient();
        setValidSubmit(true);
      } else {
        setValidSubmit(false);
      }
    } else {
      setValidSubmit(false);
    }
  }, [
    eventType,
    chosenClient,
    customEvent,
    setChosenClient,
    fromDate,
    untilDate,
  ]);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={closeModal}>
      <View style={styles.modalContainer}>
        <View style={styles.modal}>
          <ScrollView style={styles.scrollContentContainer}>
            <Text>Pick a date: </Text>
            <DatePicker
              modal
              open={openDate}
              date={date}
              mode={'date'}
              onConfirm={handleDate}
              onCancel={() => {
                setOpenDate(false);
              }}
            />
            <TouchableOpacity
              style={[styles.button, styles.backButton]}
              onPress={() => setOpenDate(true)}>
              <Text>
                <Text>
                  {`${date.getFullYear()}-${(date.getMonth() + 1)
                    .toString()
                    .padStart(2, '0')}-${date
                    .getDate()
                    .toString()
                    .padStart(2, '0')}`}
                </Text>
              </Text>
            </TouchableOpacity>
            <Text>Event Type:</Text>
            <SelectList
              placeholder={'Choose event'}
              setSelected={handleSelectType}
              data={eventTypeData}
              save="value"
            />
            {clientMenuVisible && (
              <View>
                <Text>Client:</Text>
                <SelectList
                  setSelected={val => setChosenClient(val)}
                  placeholder={'Select Client'}
                  data={clientsData}
                  save="key"
                />
              </View>
            )}
            {customEventVisible && (
              <View>
                <Text>Event Name:</Text>
                <TextInput
                  onChangeText={handleCustomEvent}
                  style={styles.input}
                  placeholder="Cycling Class"
                />
              </View>
            )}
            <Text>Description:</Text>
            <TextInput
              style={styles.input}
              onChangeText={text => {
                setDescription(text);
              }}
            />
            <Text>Time From: </Text>
            <TouchableOpacity
              style={[styles.button, styles.backButton]}
              onPress={() => setOpenFrom(true)}>
              <Text>{`${fromDate
                .getHours()
                .toString()
                .padStart(2, '0')}:${fromDate
                .getMinutes()
                .toString()
                .padStart(2, '0')}`}</Text>
            </TouchableOpacity>
            <DatePicker
              modal
              open={openFrom}
              date={fromDate}
              mode={'time'}
              onConfirm={handleTimeFrom}
              onCancel={() => {
                setOpenFrom(false);
              }}
            />
            <Text>End Time:</Text>
            <TouchableOpacity
              style={[styles.button, styles.backButton]}
              onPress={() => setOpenUntil(true)}>
              <Text>
                {`${untilDate
                  .getHours()
                  .toString()
                  .padStart(2, '0')}:${untilDate
                  .getMinutes()
                  .toString()
                  .padStart(2, '0')}`}
              </Text>
            </TouchableOpacity>
            <DatePicker
              modal
              open={openUntil}
              date={untilDate}
              mode={'time'}
              onConfirm={handleTimeUntil}
              onCancel={() => {
                setOpenUntil(false);
              }}
            />
            <TouchableOpacity
              onPress={submitEvent}
              style={[styles.button, styles.optionButton]}
              disabled={!validSubmit}>
              <Text style={styles.buttonText}>Schedule</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleCancel}
              style={[styles.button, styles.closeButton]}>
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};
const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modal: {
    width: '90%',
    height: '80%',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
  },
  scrollContentContainer: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  button: {
    marginTop: 5,
    paddingVertical: 20,
    borderRadius: 5,
  },

  backButton: {
    marginRight: 10,
    backgroundColor: '#f2f2f2',
  },
  buttonText: {
    textAlign: 'center',
    color: 'white',
    fontSize: 16,
  },
  optionButton: {
    marginRight: 10,
    backgroundColor: 'blue',
  },
  closeButton: {
    marginRight: 10,
    backgroundColor: 'red',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
});

export default EventOptionsModal;
