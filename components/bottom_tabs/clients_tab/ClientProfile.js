import React, {useEffect, useContext, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Button,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import DataContext from '../../DataContext';
import {
  deleteClients,
  getClientsInfo,
} from '../../../db_management/local_db_data';
import {
  postDeleteClientsToApi,
  postUpdatedClientToApi,
} from '../../../db_management/api_calls';
import {updateClient} from '../../../db_management/local_db_data';
import DeleteClientModal from './DeleteClient';
import EditClientModal from './EditClientModal';

const ClientProfileScreen = ({route, navigation}) => {
  const {clientData} = route.params;
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editedClientData, setEditedClientData] = useState(clientData);

  const {userInfo, setUserInfo, clientsInfo, setClientsInfo} =
    useContext(DataContext);

  const handleSaveChanges = editedData => {
    // Save the edited data
    setEditedClientData(editedData);
    // TODO: update sqlite
    updateClient(editedData, 1);
    // send POST request to update entry in mysql
    postUpdatedClientToApi(editedData);

    // Updating client within data context
    setClientsInfo(prevClientsInfo => {
      return prevClientsInfo.map(client => {
        if (client.id === editedData.id) {
          return editedData;
        } else {
          return client;
        }
      });
    });
  };

  const handleEdit = () => {
    setEditModalVisible(true);
  };

  const closeEditModal = () => {
    setEditModalVisible(false);
  };

  const updateTotalClients = totalClients => {
    setUserInfo(prevUserInfo => ({
      ...prevUserInfo,
      total_clients: totalClients,
    }));
  };

  const deleteClient = async () => {
    // Update local database
    await deleteClients([editedClientData], clientsInfo.length - 1, 1);
    // Update MySQL remote database
    await postDeleteClientsToApi([editedClientData]);
    const d = await getClientsInfo(1);
    setClientsInfo(d);
    updateTotalClients(d.length);
    closeDeleteModal();
    navigation.goBack();
  };

  const openDeleteModal = () => {
    setDeleteModalVisible(true);
  };

  const closeDeleteModal = () => {
    setDeleteModalVisible(false);
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
        <Text style={styles.editButtonText}>Edit</Text>
      </TouchableOpacity>
      <Text style={styles.nameText}>{`${editedClientData.id}`}</Text>
      <Text
        style={
          styles.nameText
        }>{`${editedClientData.first_name} ${editedClientData.last_name}`}</Text>
      <Text style={styles.infoText}>{`Email: ${editedClientData.email}`}</Text>
      <Text
        style={styles.infoText}>{`Tel. number: ${editedClientData.tel}`}</Text>
      <Text style={styles.infoText}>{`Online client: ${
        editedClientData.online ? 'Yes' : 'No'
      }`}</Text>
      <Text style={styles.infoText}>{`Sex: ${
        editedClientData.sex ? 'Male' : 'Female'
      }`}</Text>
      <Text
        style={
          styles.infoText
        }>{`Sessions Left: ${editedClientData.sessions_left}`}</Text>
      <Text
        style={
          styles.infoText
        }>{`Total number of sessions: ${editedClientData.total_sessions}`}</Text>
      <Text
        style={
          styles.infoText
        }>{`Earnings: £${editedClientData.total_earnings}`}</Text>
      <EditClientModal
        visible={editModalVisible}
        closeModal={closeEditModal}
        clientData={editedClientData}
        saveChanges={handleSaveChanges}
      />
      <DeleteClientModal
        visible={deleteModalVisible}
        closeModal={closeDeleteModal}
        btnAction={deleteClient}
        popupText={'Delete client profile?'}
        actionBtnText={'Delete'}
        secondaryBtnText={'Cancel'}
      />
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.deleteButton, styles.button]}
          onPress={openDeleteModal}>
          <Text style={styles.deleteButtonTxt}>Delete Client</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.paymentReqButton, styles.button]}>
          <Text style={styles.paymentButtonTxt}>Request Payment</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

ClientProfileScreen.navigationOptions = {
  headerShown: true,
  headerLeft: () => null,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  editButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    padding: 10,
    borderRadius: 5,
    backgroundColor: '#ff4081',
  },
  editButtonText: {
    fontFamily: 'Poppins',
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  nameText: {
    fontFamily: 'Poppins',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333333',
  },
  infoText: {
    fontFamily: 'Poppins',
    fontSize: 16,
    marginBottom: 10,
    color: '#666666',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginTop: 10,
  },
  deleteButtonTxt: {
    fontFamily: 'Poppins',
    textAlign: 'center',
    top: '25%',
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  paymentButtonTxt: {
    fontFamily: 'Poppins',
    textAlign: 'center',
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  button: {
    flex: 0.4,
    paddingVertical: 10,
    borderRadius: 5,
  },
  deleteButton: {
    backgroundColor: '#ff4081',
  },
  paymentReqButton: {
    backgroundColor: '#aed580',
    marginLeft: 20,
  },
});

export default ClientProfileScreen;
