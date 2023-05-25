import React, {useState, useEffect, useContext} from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {getUserInfo} from '../../local_database/local_db_get_data';
import DataContext from '../DataContext';
import {useFocusEffect} from '@react-navigation/native';

const DashboardScreen = ({route}) => {
  const {userInfo} = useContext(DataContext);
  // useFocusEffect(
  //   React.useCallback(() => {
  //     // Perform any necessary data fetching or updates here
  //     // This code will run each time the screen receives focus

  //     return () => {
  //       // Optional cleanup function
  //       // This code will run when the screen loses focus
  //     };
  //   }, []),
  // );

  //console.log('INSIDE Dashboard: ' + clientsInfo[0]);
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Dashboard</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>
            {userInfo.first_name + ' ' + userInfo.last_name}
          </Text>
          <Text style={styles.statLabel}>Name</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>£{5000}</Text>
          <Text style={styles.statLabel}>Earnings</Text>
        </View>
        {/* <View style={styles.stat}>
          <Text style={styles.statValue}>{340}</Text>
          <Text style={styles.statLabel}>Total Sessions</Text>
        </View> */}
        <View style={styles.stat}>
          <Text style={styles.statValue}>{userInfo.total_clients}</Text>
          <Text style={styles.statLabel}>Number of Clients</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 20,
    backgroundColor: '#2f2f2f',
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  content: {
    marginTop: 50,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stat: {
    backgroundColor: '#f2f2f2',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    width: '80%',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
});
export default DashboardScreen;
