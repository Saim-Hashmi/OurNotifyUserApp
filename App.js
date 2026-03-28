import React from 'react';
import { LogBox } from 'react-native';

const originalConsoleError = console.error;
console.error = (...args) => {
  if (typeof args[0] === 'string' && args[0].includes('A props object containing a "key" prop is being spread into JSX')) {
    return;
  }
  originalConsoleError(...args);
};

LogBox.ignoreLogs([
  'In React 18, SSRProvider is not necessary',
  'componentWillReceiveProps has been renamed',
  'componentWillMount has been renamed',
  'Support for defaultProps will be removed from memo components',
]);
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Login from './src/screens/Login';
import HomeScreenRouter from './src/screens/HomeScreenRouter';
import VehicleSelect from './src/screens/VehicleSelect';
import EngineOnOff from './src/screens/EngineOnOff';
import Speed from './src/screens/Speed';
import Movementalert from './src/screens/Movementalert';
import Notifications from './src/screens/Notifications';
import Setting from './src/screens/SettingNew';
import ShowAllDevices from './src/screens/ShowAllDevices';
import LocationHistory from './src/screens/LocationHistory';
import LocationHistoryOld from './src/screens/LocationHistoryOld';
import AddGeofnecing from './src/screens/AddGeofnecing';
import ShowGeofencing from './src/screens/ShowGeofencing';
import ShowTicket from './src/screens/ShowTicket';
import Addticket from './src/screens/Addticket';
import ShowGeofenceOnMap from './src/screens/ShowGeofenceOnMap';
import Router from './src/screens/Router';
import ForgetPassword from './src/screens/ForgetPassword';
import ContactUs from './src/screens/ContactUs';
import GeofencingNew from './src/screens/GeofencingNew';
import Safemode from './src/screens/Safemode';
import AccountScreen from './src/screens/AccountScreen';
import ChangePassword from './src/screens/ChangePassword';
import TransactionScreen from './src/screens/TransactionScreen';

import { NativeBaseProvider } from 'native-base';

const Stack = createStackNavigator();

function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Router" component={Router} />
      <Stack.Screen name="Safemode" component={Safemode} />
      <Stack.Screen name="ShowGeofencing" component={GeofencingNew} />
      <Stack.Screen name="ContactUs" component={ContactUs} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="AddGeofnecing" component={AddGeofnecing} />
      <Stack.Screen name="ShowGeofenceOnMap" component={ShowGeofenceOnMap} />
      <Stack.Screen name="ForgetPassword" component={ForgetPassword} />
      <Stack.Screen name="Addticket" component={Addticket} />
      <Stack.Screen name="ShowTicket" component={ShowTicket} />
      <Stack.Screen name="LocationHistory" component={LocationHistoryOld} />
      <Stack.Screen name="ShowAllDevices" component={ShowAllDevices} options={{ title: "Show All Devices", headerShown: false }} />
      <Stack.Screen name="Notifications" component={Notifications} />
      <Stack.Screen name="HomeScreenRouter" component={HomeScreenRouter} />
      <Stack.Screen name="VehicleSelect" component={VehicleSelect} />
      <Stack.Screen name="EngineOnOff" component={EngineOnOff} />
      <Stack.Screen name="Speed" component={Speed} />
      <Stack.Screen name="Movementalert" component={Movementalert} />
      <Stack.Screen name="Setting" component={Setting} />
      <Stack.Screen name="ChangePassword" component={ChangePassword} />
      <Stack.Screen name="AccountScreen" component={AccountScreen} />
      <Stack.Screen name="TransactionScreen" component={TransactionScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NativeBaseProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </NativeBaseProvider>
  );
}
