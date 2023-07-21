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
    let sessionsLeftColor = 'black';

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
    backgroundColor: '#fff',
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
    shadowColor: 'rgba(99, 78, 210 , 0.8)',
    shadowOffset: {width: 3, height: 3},
    shadowOpacity: 0.5,
    shadowRadius: 53,
  },

  clientName: {
    fontFamily: 'Poppins-Medium',
    fontSize: 18,
    marginBottom: 8,
  },
  sessionLeft: {
    fontFamily: 'Poppins',
    fontSize: 16,
  },
  addButtonContainer: {
    position: 'absolute',
    bottom: 160,
    right: 20,
    backgroundColor: '#634ed2',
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
