import React, {
  useEffect,
  useState,
  useContext,
  useSyncExternalStore,
} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Button,
  Modal,
  StyleSheet,
  ScrollView,
} from 'react-native';
import {BlurView} from '@react-native-community/blur';

import {useNavigation} from '@react-navigation/native';
import NewClientModal from './AddClient';
import DataContext from '../../DataContext';

import {postUpdateUserToApi} from '../../../db_management/api_calls';

const ClientsScreen = ({clients}) => {
  const navigation = useNavigation();
  const {clientsInfo, setClientsInfo, userInfo, setUserInfo} =
    useContext(DataContext);
  const [modalVisible, setModalVisible] = useState(false);

  const updateClients = data => {
    setClientsInfo(data);
  };

  const openModal = () => {
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };

  const handleClientPress = client => {
    // navigate to the client profile page with the client's data as a parameter
    console.log('Client data:' + JSON.stringify(client));
    navigation.navigate('ClientProfile', {
      clientData: client,
    });
  };

  useEffect(() => {
    if (userInfo) {
      postUpdateUserToApi(userInfo);
    }
  }, [userInfo]);

  const updateUserInfo = clients => {
    setUserInfo(prevUserInfo => ({
      ...prevUserInfo,
      total_clients: clients.length,
    }));
  };

  const renderClientItem = ({item}) => {
    const sessionsLeft = item.sessions_left;
    let sessionsLeftColor = 'green';

    if (sessionsLeft < 7) {
      sessionsLeftColor = '#ff7f00';
    }

    if (sessionsLeft < 5) {
      sessionsLeftColor = 'red';
    }

    return (
      <TouchableOpacity
        style={styles.clientItem}
        onPress={() => handleClientPress(item)}>
        <View>
          <Text style={styles.clientName}>
            {item.first_name + ' ' + item.last_name}
          </Text>
          <Text style={[styles.sessionLeft, {color: sessionsLeftColor}]}>
            Sessions Left: {item.sessions_left}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={clients}
        contentContainerStyle={styles.listContent}
        renderItem={renderClientItem}
        keyExtractor={item => item.id.toString()}
      />
      <NewClientModal
        visible={modalVisible}
        closeModal={closeModal}
        clients={clientsInfo}
        updateClients={updateClients}
        userId={userInfo.id}
      />
      <BlurView style={styles.blurView} blurType="light" blurAmount={5} />
      <TouchableOpacity style={styles.addButtonContainer} onPress={openModal}>
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF0F5',
  },
  listContent: {
    paddingBottom: 140, // Adjust the value to leave space for the navigation menu
  },
  clientItem: {
    backgroundColor: '#fff',
    padding: 24,
    marginTop: 24,
    marginHorizontal: 24,
    elevation: 5,
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: 'black',
    borderRadius: 8,
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },

  clientName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  sessionLeft: {
    fontSize: 16,
  },
  addButtonContainer: {
    position: 'absolute',
    bottom: 160,
    right: 20,
    backgroundColor: '#800080',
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
  blurView: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 0,
    top: '85%',
    borderRadius: 25,
  },
});

export default ClientsScreen;
