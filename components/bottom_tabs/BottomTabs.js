import React, {useContext, useState} from 'react';
import {
  Text,
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
  TextInput,
} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createStackNavigator} from '@react-navigation/stack';
import ClientsScreen from './clients_tab/Clients';
import ClientProfileScreen from './clients_tab/ClientProfile';
import DashboardScreen from './dashboard_tab/Dashboard';
import InsightsScreen from './insights_tab/Insights';
import SettingsScreen from './settings_tab/Settings';
import CalendarScreen from './calendar_tab/Calendar';
import DataContext from '../DataContext';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const ClientsStack = ({route}) => {
  const {clientsInfo} = useContext(DataContext);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredClients = clientsInfo.filter(client => {
    const fullName = `${client.first_name} ${client.last_name}`.toLowerCase();
    const search = searchQuery.toLowerCase();
    return fullName.includes(search);
  });

  const handleSearchQueryChange = query => {
    setSearchQuery(query);
  };

  return (
    <Stack.Navigator initialRouteName="ClientsList">
      <Stack.Screen
        name="ClientsList"
        children={() => <ClientsScreen clients={filteredClients} />}
        options={{
          headerShown: true,
          headerTitle: 'Clients',
          headerTitleStyle: {
            fontFamily: 'Poppins',
            fontSize: 20,
          },
          headerStyle: {
            backgroundColor: '#634ed2',
          },
          headerTintColor: 'white',
          headerRight: () => (
            <TextInput
              placeholder="Search clients..."
              placeholderTextColor="white"
              style={{fontFamily: 'Poppins', color: 'white'}}
              value={searchQuery}
              onChangeText={handleSearchQueryChange}
            />
          ),
        }}
      />
      <Stack.Screen
        name="ClientProfile"
        component={ClientProfileScreen}
        options={{
          headerShown: true,
          headerTitle: 'Client Profile',
          headerTitleStyle: {
            fontFamily: 'Poppins',
            fontSize: 20,
          },
        }}
      />
    </Stack.Navigator>
  );
};

const ClientsTabIcon = ({size, focused, color}) => (
  <View style={iconsStyle}>
    <Image
      resizeMode="contain"
      style={{
        width: 30,
        height: 30,
        tintColor: focused ? '#634ed2' : '#748c94',
      }}
      source={require('../../assets/icons/clients.png')}
    />
  </View>
);

const CalendarTabIcon = ({size, focused, color}) => (
  <View style={iconsStyle}>
    <Image
      resizeMode="contain"
      style={{
        width: 30,
        height: 30,
        tintColor: focused ? '#634ed2' : '#748c94',
      }}
      source={require('../../assets/icons/calendar.png')}
    />
  </View>
);

const DashboardTabIcon = ({size, focused, color}) => (
  <View style={iconsStyle}>
    <Image
      resizeMode="contain"
      style={{
        width: 30,
        height: 30,
        tintColor: focused ? '#634ed2' : '#748c94',
      }}
      source={require('../../assets/icons/dashboard.png')}
    />
  </View>
);

const InsightsTabIcon = ({size, focused, color}) => (
  <View style={iconsStyle}>
    <Image
      resizeMode="contain"
      style={{
        width: 30,
        height: 30,
        tintColor: focused ? '#634ed2' : '#748c94',
      }}
      source={require('../../assets/icons/insights.png')}
    />
  </View>
);

const SettingsTabIcon = ({size, focused, color}) => (
  <View style={iconsStyle}>
    <Image
      resizeMode="contain"
      style={{
        width: 30,
        height: 30,
        tintColor: focused ? '#634ed2' : '#748c94',
      }}
      source={require('../../assets/icons/settings.png')}
    />
  </View>
);

const NavBar = () => {
  const {userInfo, clientsInfo} = useContext(DataContext);

  return (
    <Tab.Navigator
      initialRouteName="Dashboard"
      screenOptions={({route}) => ({
        tabBarShowLabel: true,
        tabBarStyle: [
          {
            position: 'absolute',
            bottom: 25,
            left: 20,
            right: 20,
            elevation: 0,
            backgroundColor: '#fff',
            borderColor: '#fff',
            borderRadius: 20,
            height: 90,
          },
          null,
        ],
      })}>
      <Tab.Screen
        name="Clients"
        component={ClientsStack}
        options={{
          headerShown: false,
          tabBarIcon: ClientsTabIcon,
        }}
      />
      <Tab.Screen
        name="Calendar"
        component={CalendarScreen}
        options={{
          tabBarIcon: CalendarTabIcon,
          headerTitleStyle: {
            fontFamily: 'Poppins',
            fontSize: 20,
          },
          headerStyle: {
            backgroundColor: '#634ed2',
          },
        }}
      />
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        initialParams={{userInfo}}
        options={{
          tabBarIcon: DashboardTabIcon,
          headerTitleStyle: {
            fontFamily: 'Poppins',
            fontSize: 20,
          },
        }}
      />
      <Tab.Screen
        name="Insights"
        component={InsightsScreen}
        options={{
          tabBarIcon: InsightsTabIcon,
          headerTitleStyle: {
            fontFamily: 'Poppins',
            fontSize: 20,
          },
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: SettingsTabIcon,
          headerTitleStyle: {
            fontFamily: 'Poppins',
            fontSize: 20,
          },
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({});

const iconsStyle = StyleSheet.create({
  alignItems: 'center',
  justifyContent: 'center',
  top: 10,
});

export default NavBar;
