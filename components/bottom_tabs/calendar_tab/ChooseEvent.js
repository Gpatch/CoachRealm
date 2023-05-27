import {ModalFadeTransition} from '@react-navigation/stack/lib/typescript/src/TransitionConfigs/TransitionPresets';
import React, {useState, useEffect, useContext} from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import ClientChooseModal from './ChooseClient';

const EventOptionsModal = ({visible, closeModal, openModal, date}) => {
  const [clientModalVisible, setClientModalVisible] = useState(false);

  const eventSelecton = () => {
    console.log('Event Selection Page');
  };

  const openClientModal = () => {
    setClientModalVisible(true);
  };

  const closeClientModal = () => {
    setClientModalVisible(false);
  };

  const handleSessionsBtnPress = () => {
    openClientModal();
    closeModal();
  };

  return (
    <View>
      <ClientChooseModal
        visible={clientModalVisible}
        closeModal={closeClientModal}
        openModal={openClientModal}
        openChooseEventModal={openModal}
        date={date}
      />
      <Modal
        visible={visible}
        animationType="fade"
        transparent={true}
        onRequestClose={closeModal}>
        <View style={styles.modalContainer}>
          <View style={styles.modal}>
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                onPress={handleSessionsBtnPress}
                style={[styles.button, styles.optionButton]}>
                <Text style={styles.buttonText}>Schedule Session</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={eventSelecton}
                style={[styles.button, styles.optionButton]}>
                <Text style={styles.buttonText}>Schedule other event</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={closeModal}
                style={[styles.button, styles.closeButton]}>
                <Text style={styles.buttonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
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
  buttonContainer: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  button: {
    marginTop: 20,
    paddingVertical: 20,
    borderRadius: 5,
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
});

export default EventOptionsModal;
