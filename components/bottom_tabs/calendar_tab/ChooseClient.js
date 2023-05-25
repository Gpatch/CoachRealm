import {DefaultTransition} from '@react-navigation/stack/lib/typescript/src/TransitionConfigs/TransitionPresets';
import React, {useState, useContext} from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import DataContext from '../../DataContext';

const ClientChooseModal = ({visible, closeModal, openEventsModal}) => {
  const {clientsInfo} = useContext(DataContext);

  const goBack = () => {
    closeModal();
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={true}
      onRequestClose={closeModal}>
      <View style={styles.modalContainer}>
        <View style={styles.modal}>
          <Text>Hello World!</Text>
          <TouchableOpacity
            onPress={goBack}
            style={[styles.button, styles.backButton]}>
            <Text>Go Back</Text>
          </TouchableOpacity>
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
  button: {
    marginTop: 20,
    paddingVertical: 20,
    borderRadius: 5,
  },
  backButton: {
    marginRight: 10,
    backgroundColor: 'blue',
  },
});

export default ClientChooseModal;
