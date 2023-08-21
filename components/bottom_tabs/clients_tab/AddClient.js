import React, {useState, useEffect, useContext} from 'react';
import {
  StyleSheet,
  Button,
  TouchableOpacity,
  View,
  Modal,
  Text,
  TextInput,
  ScrollView,
} from 'react-native';
import {
  addNewClient,
  getClientInfo,
} from '../../../db_management/local_db_data';
import {getClientsInfo} from '../../../db_management/local_db_data';
import {postClientsToApi} from '../../../db_management/api_calls';
import DataContext from '../../DataContext';
import {getMaxClientId} from '../../../db_management/local_db_data';
import {postUpdateUserToApi} from '../../../db_management/api_calls';
import {ColorSpace} from 'react-native-reanimated';

const NewClientModal = ({
  visible,
  closeModal,
  clients,
  total,
  updateClients,
  userId,
}) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [tel, setTel] = useState('');
  const [onlineClient, setOnlineClient] = useState(null);
  const [sex, setSex] = useState(null);
  const [sessionsLeft, setSessionsLeft] = useState(0);
  const [totalSessions, setTotalSessions] = useState(0);
  const [earnings, setEarnings] = useState(0);
  const {userInfo, setUserInfo} = useContext(DataContext);

  const updateTotalClients = totalClients => {
    setUserInfo(prevUserInfo => ({
      ...prevUserInfo,
      total_clients: totalClients,
    }));
  };

  const resetFields = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setTel('');
    setOnlineClient(null);
    setSex(null);
    setSessionsLeft(0);
    setTotalSessions(0);
    setEarnings(0);
  };

  const close = () => {
    resetFields();
    closeModal();
  };

  const handleOnlineClient = option => {
    if (option === 'Yes') {
      setOnlineClient(true);
    } else {
      setOnlineClient(false);
    }
  };
  const isOnlineClient = option => {
    let option_val = false;
    if (option === 'Yes') {
      option_val = true;
    } else {
      option_val = false;
    }
    return onlineClient === option_val;
  };

  const handleSex = option => {
    if (option === 'Male') {
      setSex(true);
    } else {
      setSex(false);
    }
  };
  const isSexSelected = option => {
    let option_val = false;
    if (option === 'Male') {
      option_val = true;
    } else {
      option_val = false;
    }
    return sex === option_val;
  };

  const handleFirstName = text => {
    setFirstName(text);
  };
  const handleLastName = text => {
    setLastName(text);
  };

  const handleEmail = text => {
    setEmail(text);
  };

  const handlTel = text => {
    setTel(text);
  };

  const handleSessionsLeft = val => {
    let numericValue = 0;
    numericValue = val.replace(/[^0-9]/g, '');
    const parsedValue = parseInt(numericValue, 10);
    setSessionsLeft(isNaN(parsedValue) ? undefined : parsedValue);
  };

  const handleTotalSessions = val => {
    const numericValue = val.replace(/[^0-9]/g, '');
    const parsedValue = parseInt(numericValue, 10);
    setTotalSessions(isNaN(parsedValue) ? undefined : parsedValue);
  };

  const handleEarnings = val => {
    const numericValue = val.replace(/[^0-9]/g, '');
    const parsedValue = parseInt(numericValue, 10);
    setEarnings(isNaN(parsedValue) ? undefined : parsedValue);
  };

  useEffect(() => {
    if (userInfo) {
      postUpdateUserToApi(userInfo);
    }
  }, [userInfo]);

  const handleAddClient = async () => {
    // Validate the mandatory fields before proceeding
    try {
      if (!firstName.trim()) {
        alert('First Name is required!');
        return;
      } else if (!lastName.trim()) {
        alert('Last Name is required!');
        return;
      } else if (!email.trim() && !tel.trim()) {
        alert('Either email or tel number is required!');
        return;
      } else if (onlineClient == null) {
        alert('Please choose the type of client!');
        return;
      } else if (sex == null) {
        alert('Please choose the sex of the client');
        return;
      } else {
        console.log(clients.length);
        const local_data = {
          user_id: userId,
          email: email,
          first_name: firstName,
          last_name: lastName,
          tel: tel,
          sex: sex,
          online: onlineClient,
          total_sessions: totalSessions,
          sessions_left: sessionsLeft,
          total_earnings: earnings,
        };

        const client_id = await addNewClient(
          local_data,
          clients.length + 1,
          userId,
        );

        const api_data = {
          id: client_id,
          user_id: userId,
          email: email,
          first_name: firstName,
          last_name: lastName,
          tel: tel,
          sex: sex,
          online: onlineClient,
          total_sessions: totalSessions,
          sessions_left: sessionsLeft,
          total_earnings: earnings,
        };
        await postClientsToApi(api_data);
        const d = await getClientsInfo(1);
        updateClients(d);
        updateTotalClients(d.length);
        close();
      }
    } catch (error) {
      console.warn(error);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={close}>
      <View style={styles.modalContainer}>
        <View style={styles.modal}>
          <Text style={styles.modalTitle}>New Client</Text>
          <ScrollView contentContainerStyle={styles.scrollContentContainer}>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>First Name:</Text>
              <TextInput
                onChangeText={handleFirstName}
                style={styles.input}
                placeholder="Enter first name"
              />

              <Text style={styles.label}>Last Name:</Text>
              <TextInput
                onChangeText={handleLastName}
                style={styles.input}
                placeholder="Enter last name"
              />

              <Text style={styles.label}>Email:</Text>
              <TextInput
                onChangeText={handleEmail}
                style={styles.input}
                placeholder="Enter email"
                autoCapitalize="none"
              />

              <Text style={styles.label}>Tel number:</Text>
              <TextInput
                onChangeText={handlTel}
                style={styles.input}
                placeholder="Enter telephone number"
              />

              <Text style={styles.label}>Online Client:</Text>
              <View style={styles.optionContainer}>
                <TouchableOpacity
                  style={[
                    styles.optionButton,
                    isOnlineClient('Yes') && styles.selectedButton,
                  ]}
                  onPress={() => handleOnlineClient('Yes')}>
                  <Text
                    style={[
                      styles.optionButtonText,
                      isOnlineClient('Yes') && styles.selectedButtonText,
                    ]}>
                    Yes
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.optionButton,
                    isOnlineClient('No') && styles.selectedButton,
                  ]}
                  onPress={() => handleOnlineClient('No')}>
                  <Text
                    style={[
                      styles.optionButtonText,
                      isOnlineClient('No') && styles.selectedButtonText,
                    ]}>
                    No
                  </Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.label}>Sex:</Text>
              <View style={styles.optionContainer}>
                <TouchableOpacity
                  style={[
                    styles.optionButton,
                    isSexSelected('Male') && styles.selectedButton,
                  ]}
                  onPress={() => handleSex('Male')}>
                  <Text
                    style={[
                      styles.optionButtonText,
                      isSexSelected('Male') && styles.selectedButtonText,
                    ]}>
                    Male
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.optionButton,
                    isSexSelected('Female') && styles.selectedButton,
                  ]}
                  onPress={() => handleSex('Female')}>
                  <Text
                    style={[
                      styles.optionButtonText,
                      isSexSelected('Female') && styles.selectedButtonText,
                    ]}>
                    Female
                  </Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.label}>Sessions Left:</Text>
              <TextInput
                onChangeText={handleSessionsLeft}
                style={styles.input}
                value={sessionsLeft !== undefined ? String(sessionsLeft) : ''}
                placeholder="Enter sessions left"
                keyboardType="numeric"
              />

              <Text style={styles.label}>Total Number of Sessions:</Text>
              <TextInput
                onChangeText={handleTotalSessions}
                style={styles.input}
                value={totalSessions !== undefined ? String(totalSessions) : ''}
                placeholder="Enter total number of sessions"
                keyboardType="numeric"
              />

              <Text style={styles.label}>Earnings:</Text>
              <TextInput
                onChangeText={handleEarnings}
                style={styles.input}
                value={earnings !== undefined ? String(earnings) : ''}
                placeholder="Enter earnings"
                keyboardType="numeric"
              />
            </View>
          </ScrollView>
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              onPress={close}
              style={[styles.button, styles.closeButton]}>
              <Text style={styles.buttonText}>Close</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleAddClient}
              style={[styles.button, styles.addButton]}>
              <Text style={styles.buttonText}>Add</Text>
            </TouchableOpacity>
          </View>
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
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  scrollContentContainer: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  optionContainer: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  optionButton: {
    marginRight: 10,
    padding: 5,
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 5,
  },
  optionButtonText: {
    fontSize: 14,
    color: 'black',
  },
  selectedButton: {
    backgroundColor: 'blue',
  },
  selectedButtonText: {
    color: 'white',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  button: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 5,
  },
  closeButton: {
    marginRight: 10,
    backgroundColor: 'blue',
  },
  addButton: {
    backgroundColor: '#3484f0',
  },
  buttonText: {
    textAlign: 'center',
    color: 'white',
    fontSize: 16,
  },
});

export default NewClientModal;
