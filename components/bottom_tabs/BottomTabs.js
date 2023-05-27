import React, {useContext} from 'react';
import {Text, View, StyleSheet, Image} from 'react-native';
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

const ClientsStack = ({clientsInfo, userInfo}) => (
  <Stack.Navigator
    initialRouteName="ClientsList"
    screenOptions={{headerShown: false}}>
    <Stack.Screen name="ClientsList" component={ClientsScreen} />
    <Stack.Screen name="ClientProfile" component={ClientProfileScreen} />
  </Stack.Navigator>
);

const ClientsTabIcon = ({size, focused, color}) => (
  <View style={iconsStyle}>
    <Image
      resizeMode="contain"
      style={{
        width: 30,
        height: 30,
        tintColor: focused ? '#800080' : '#748c94',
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
        tintColor: focused ? '#800080' : '#748c94',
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
        tintColor: focused ? '#800080' : '#748c94',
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
        tintColor: focused ? '#800080' : '#748c94',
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
        tintColor: focused ? '#800080' : '#748c94',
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
            backgroundColor: '#ffffff',
            borderColor: '#ffffff',
            borderRadius: 15,
            height: 90,
          },
          null,
        ],
      })}>
      <Tab.Screen
        name="Clients"
        component={ClientsStack}
        initialParams={{clientsInfo, userInfo}}
        options={{
          tabBarIcon: ClientsTabIcon,
        }}
      />
      <Tab.Screen
        name="Calendar"
        component={CalendarScreen}
        options={{
          tabBarIcon: CalendarTabIcon,
        }}
      />
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        initialParams={{userInfo}}
        options={{
          tabBarIcon: DashboardTabIcon,
        }}
      />
      <Tab.Screen
        name="Insights"
        component={InsightsScreen}
        options={{
          tabBarIcon: InsightsTabIcon,
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: SettingsTabIcon,
        }}
      />
    </Tab.Navigator>
  );
};
const iconsStyle = StyleSheet.create({
  alignItems: 'center',
  justifyContent: 'center',
  top: 10,
});

export default NavBar;
