import {StyleSheet, Text, View, Button} from 'react-native';
import React, {useEffect} from 'react';

const ClientProfileScreen = ({route, navigation}) => {
  const {clientData} = route.params;

  return (
    <View style={styles.container}>
      <Text
        style={
          styles.nameText
        }>{`${clientData.first_name} ${clientData.last_name}`}</Text>
      <Text style={styles.infoText}>{`Email: ${clientData.email}`}</Text>
      <Text style={styles.infoText}>{`Tel. number: ${clientData.tel}`}</Text>
      <Text style={styles.infoText}>{`Online client: ${
        clientData.online ? 'Yes' : 'No'
      }`}</Text>
      <Text style={styles.infoText}>{`Sex: ${
        clientData.sex ? 'Male' : 'Female'
      }`}</Text>
      <Text
        style={
          styles.infoText
        }>{`Sessions Left: ${clientData.sessions_left}`}</Text>
      <Text
        style={
          styles.infoText
        }>{`Total number of sessions: ${clientData.total_sessions}`}</Text>
      <Text
        style={
          styles.infoText
        }>{`Earnings: £${clientData.total_earnings}`}</Text>
      <Button title="Go back" onPress={() => navigation.goBack()} />
    </View>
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
  nameText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  infoText: {
    fontSize: 16,
    marginBottom: 10,
  },
});

export default ClientProfileScreen;
