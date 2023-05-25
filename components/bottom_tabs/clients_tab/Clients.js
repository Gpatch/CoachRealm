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
import {useNavigation} from '@react-navigation/native';
import NewClientModal from './AddClient';
import DataContext from '../../DataContext';
import {deleteClients} from '../../../db_management/local_db_data';
import {postDeleteClientsToApi} from '../../../db_management/api_calls';
import {postUpdateUserToApi} from '../../../db_management/api_calls';

const ClientsScreen = ({route}) => {
  const navigation = useNavigation();
  const {clientsInfo, setClientsInfo, userInfo, setUserInfo} =
    useContext(DataContext);
  const [modalVisible, setModalVisible] = useState(false);
  const [editing, setEditing] = useState(false);
  const [selectedClients, setSelectedClients] = useState([]);
  const [deletedClients, setDeletedClients] = useState([]);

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
    console.log('Client data:' + client);
    navigation.navigate('ClientProfile', {clientData: client});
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

  const handleDeleteClientPress = client => {
    if (editing) {
      // Remove the client from the list
      const updatedClients = clientsInfo.filter(item => item.id !== client.id);
      setDeletedClients(prevDeletedClients => [...prevDeletedClients, client]);
      setClientsInfo(updatedClients);
    }
  };

  const renderClientItem = ({item}) => {
    const sessionsLeft = item.sessions_left;
    let sessionsLeftColor = 'black';

    if (sessionsLeft < 7) {
      sessionsLeftColor = 'yellow';
    }

    if (sessionsLeft < 5) {
      sessionsLeftColor = 'red';
    }

    const isSelected = selectedClients.includes(item.id);

    return (
      <TouchableOpacity
        style={[styles.clientItem, isSelected && styles.selectedItem]}
        onPress={() => handleClientPress(item)}>
        {editing && ( //IF editing==true, then render this block within {}
          <TouchableOpacity
            style={styles.removeButton}
            onPress={() => handleDeleteClientPress(item)}>
            <Text style={styles.removeButtonText}>-</Text>
          </TouchableOpacity>
        )}
        <View style={{padding: 16}}>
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

  const toggleEditing = async () => {
    if (!editing) {
      setEditing(true);
    } else {
      if (deletedClients.length > 0) {
        // Update local database
        await deleteClients(deletedClients);
        // Update MySQL remote database
        await postDeleteClientsToApi(deletedClients);
        updateUserInfo(clientsInfo);
        setDeletedClients([]);
      }
      setEditing(false);
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={clientsInfo}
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
      <TouchableOpacity style={styles.addButtonContainer} onPress={openModal}>
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.editButtonContainer}
        onPress={toggleEditing}>
        <Text style={styles.editButtonText}>{editing ? 'Done' : 'Edit'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f8f8f8',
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

  selectedItem: {
    backgroundColor: '#A9A9A9',
  },
  clientName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  sessionLeft: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  addButtonContainer: {
    position: 'absolute',
    top: 20,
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
  editButtonContainer: {
    position: 'absolute',
    top: 80,
    right: 20,
    backgroundColor: '#800080',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 4,
  },
  editButtonText: {
    fontSize: 16,
    color: 'white',
  },
  removeButton: {
    backgroundColor: '#FF0000',
    borderRadius: 20,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  removeButtonText: {
    fontSize: 20,
    color: 'white',
  },
});

export default ClientsScreen;
