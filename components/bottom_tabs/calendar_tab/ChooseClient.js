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
import DataContext from '../../DataContext';
import AddEventModal from './AddEvent';

const ClientChooseModal = ({
  visible,
  closeModal,
  openModal,
  openChooseEventModal,
  date,
}) => {
  const {clientsInfo} = useContext(DataContext);
  const [eventModalVisible, setEventModalVisible] = useState(false);
  const [selectedClient, setSelectedClient] = useState({});

  const openEventModal = () => {
    setEventModalVisible(true);
  };

  const closeEventModal = () => {
    setEventModalVisible(false);
  };

  const handleClientPress = item => {
    setSelectedClient(item);
    openEventModal();
    closeModal();
  };

  const handleBackBtnPress = () => {
    closeModal();
    openChooseEventModal();
  };

  const renderClientItem = ({item}) => {
    console.log('choosing client' + JSON.stringify(item));
    return (
      <TouchableOpacity
        style={[styles.clientItem]}
        onPress={() => handleClientPress(item)}>
        <View style={{padding: 16}}>
          <Text style={styles.clientName}>
            {item.first_name + ' ' + item.last_name}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View>
      <AddEventModal
        visible={eventModalVisible}
        closeModal={closeEventModal}
        openModal={openEventModal}
        date={date}
        clientInfo={selectedClient}
      />
      <Modal
        visible={visible}
        animationType="fade"
        transparent={true}
        onRequestClose={closeModal}>
        <View style={styles.modalContainer}>
          <View style={styles.modal}>
            <FlatList
              data={clientsInfo}
              renderItem={renderClientItem}
              keyExtractor={item => item.id.toString()}
            />
            <TouchableOpacity
              onPress={handleBackBtnPress}
              style={[styles.button, styles.backButton]}>
              <Text>Go Back</Text>
            </TouchableOpacity>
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
  button: {
    marginTop: 20,
    paddingVertical: 20,
    borderRadius: 5,
  },
  backButton: {
    marginRight: 10,
    backgroundColor: 'blue',
  },
  clientItem: {
    backgroundColor: 'rgba(216, 252, 255, 0.6)',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'black',
  },
});

export default ClientChooseModal;
