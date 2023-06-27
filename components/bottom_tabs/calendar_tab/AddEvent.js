import {DefaultTransition} from '@react-navigation/stack/lib/typescript/src/TransitionConfigs/TransitionPresets';
import React, {useState, useContext} from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import DataContext from '../../DataContext';
import DatePicker from 'react-native-date-picker';
import {DateTime} from 'luxon';

const AddEventModal = React.memo(
  ({visible, date, closeModal, openModal, clientInfo}) => {
    const [openFrom, setOpenFrom] = useState(false);
    const [opneUntil, setOpenUntil] = useState(false);
    const [fromDate, setFromDate] = useState(new Date());
    const [untilDate, setUntilDate] = useState(new Date());
    const [notes, setNotes] = useState('');
    const {setEvents} = useContext(DataContext);

    const combineDateAndTime = (date, time) => {
      const combinedDate = new Date(date);
      combinedDate.setHours(time.getHours());
      combinedDate.setMinutes(time.getMinutes());
      return combinedDate;
    };

    return (
      <Modal
        visible={visible}
        animationType="fade"
        transparent={true}
        onRequestClose={closeModal}>
        <View style={styles.modalContainer}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>New Session</Text>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>
                {`Name: ${clientInfo.first_name} ${clientInfo.last_name}`}
              </Text>
              <Text style={styles.label}>Event Type: Client Session</Text>
              <Text style={styles.label}>Event Notes:</Text>
              <TextInput
                onChangeText={text => setNotes(text)}
                style={styles.input}
              />
              <Text style={styles.label}>Start Time:</Text>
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
                onConfirm={selectedTime => {
                  setOpenFrom(false);
                  setFromDate(combineDateAndTime(date, selectedTime));
                }}
                onCancel={() => {
                  setOpenFrom(false);
                }}
              />
              <Text style={styles.label}>End Time:</Text>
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
                open={opneUntil}
                date={untilDate}
                mode={'time'}
                onConfirm={selectedTime => {
                  setOpenUntil(false);
                  setUntilDate(combineDateAndTime(date, selectedTime));
                }}
                onCancel={() => {
                  setOpenUntil(false);
                }}
              />
            </View>
          </View>
        </View>
      </Modal>
    );
  },
);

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
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  inputContainer: {
    marginBottom: 20,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  button: {
    marginTop: 10,
    marginBottom: 20,
    paddingVertical: 20,
    borderRadius: 5,
  },
  backButton: {
    marginRight: 10,
    backgroundColor: '#f2f2f2',
  },
});

export default AddEventModal;
