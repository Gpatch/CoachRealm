import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Button,
  TouchableOpacity,
  Modal,
  TextInput,
} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';

const EditClientModal = ({visible, closeModal, clientData, saveChanges}) => {
  const [editedData, setEditedData] = useState(clientData);
  const [hasChanges, setHasChanges] = useState(false);

  const handleSaveChanges = () => {
    saveChanges(editedData);
    closeModal();
  };

  const handleCancel = () => {
    setEditedData(clientData);
    closeModal();
  };

  useEffect(() => {
    const hasDataChanged = Object.keys(clientData).some(
      key => clientData[key] !== editedData[key],
    );
    setHasChanges(hasDataChanged);
  }, [clientData, editedData]);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={closeModal}>
      <View style={styles.modalContainer}>
        <View style={styles.modal}>
          <ScrollView style={styles.scrollContentContainer}>
            <Text style={styles.modalHeading}>Edit Client Information</Text>
            <Text style={styles.fieldText}>First Name:</Text>
            <TextInput
              style={styles.input}
              value={editedData.first_name}
              onChangeText={text =>
                setEditedData({...editedData, first_name: text})
              }
              placeholder="John"
            />
            <Text style={styles.fieldText}>Last Name:</Text>
            <TextInput
              style={styles.input}
              value={editedData.last_name}
              onChangeText={text =>
                setEditedData({...editedData, last_name: text})
              }
              placeholder="Bloggs"
            />
            <Text style={styles.fieldText}> Email:</Text>
            <TextInput
              style={styles.input}
              value={editedData.email}
              onChangeText={text => setEditedData({...editedData, email: text})}
              placeholder="joe.bloggs@mail.com"
            />
            <Text style={styles.fieldText}>Telephone number:</Text>
            <TextInput
              style={styles.input}
              value={editedData.tel}
              onChangeText={text => setEditedData({...editedData, tel: text})}
              placeholder="07461293167"
            />
            <Text style={styles.fieldText}>Online:</Text>
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  editedData.online ? styles.activeOptionButton : null,
                ]}
                onPress={() => setEditedData({...editedData, online: 1})}>
                <Text style={styles.optionButtonText}>Yes</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  !editedData.online ? styles.activeOptionButton : null,
                ]}
                onPress={() => setEditedData({...editedData, online: 0})}>
                <Text style={styles.optionButtonText}>No</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.fieldText}>Sex:</Text>
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  editedData.sex ? styles.activeOptionButton : null,
                ]}
                onPress={() => setEditedData({...editedData, sex: 1})}>
                <Text style={styles.optionButtonText}>Male</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  !editedData.sex ? styles.activeOptionButton : null,
                ]}
                onPress={() => setEditedData({...editedData, sex: 0})}>
                <Text style={styles.optionButtonText}>Female</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.fieldText}>Sessions Left:</Text>
            <TextInput
              style={styles.input}
              value={editedData.sessions_left.toString()}
              onChangeText={text =>
                setEditedData({...editedData, sessions_left: parseInt(text)})
              }
              placeholder="1000"
            />
            <Text style={styles.fieldText}>Total Sessions:</Text>
            <TextInput
              style={styles.input}
              value={editedData.total_sessions.toString()}
              onChangeText={text =>
                setEditedData({...editedData, total_sessions: parseInt(text)})
              }
              placeholder="1000"
            />
            <Text style={styles.fieldText}>Total Earnings:</Text>
            <TextInput
              style={styles.input}
              value={editedData.total_earnings.toString()}
              onChangeText={text =>
                setEditedData({
                  ...editedData,
                  total_earnings: parseFloat(text),
                })
              }
              placeholder="1000"
            />
          </ScrollView>
          <TouchableOpacity
            style={[
              styles.saveButton,
              !hasChanges ? styles.disabledButton : null,
            ]}
            onPress={handleSaveChanges}
            disabled={!hasChanges}>
            <Text style={styles.saveButtonText}>Save Changes</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
            <Text style={styles.cancelButtonText}>Cancel</Text>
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
    width: '80%',
    height: '70%',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
  },
  scrollContentContainer: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  modalHeading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  saveButton: {
    backgroundColor: '#b4c5e4',
    paddingVertical: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  saveButtonText: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: '#ff4081',
    paddingVertical: 10,
    borderRadius: 5,
  },
  cancelButtonText: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  optionButton: {
    flex: 0.45,
    paddingVertical: 10,
    borderRadius: 5,
    backgroundColor: '#b4c5e4',
  },
  activeOptionButton: {
    backgroundColor: '#ff4081',
  },
  optionButtonText: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
  },
  fieldText: {
    fontSize: 16,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  disabledButton: {
    backgroundColor: 'gray',
  },
});

export default EditClientModal;
