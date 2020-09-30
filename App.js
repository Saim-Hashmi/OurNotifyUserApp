import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { createStackNavigator, createAppContainer } from "react-navigation";
import Login from './src/screens/Login';
import {setJSExceptionHandler, getJSExceptionHandler,setNativeExceptionHandler } from 'react-native-exception-handler';

import HomeScreenRouter  from './src/screens/HomeScreenRouter';
import VehicleSelect  from './src/screens/VehicleSelect';
import EngineOnOff  from './src/screens/EngineOnOff';
import Speed from './src/screens/Speed';
import Movementalert from './src/screens/Movementalert';
import Notifications from './src/screens/Notifications'
import Setting from './src/screens/SettingNew';
import ShowAllDevices from './src/screens/ShowAllDevices';
import LocationHistory from './src/screens/LocationHistory';
import AddGeofnecing from './src/screens/AddGeofnecing'
import ShowGeofencing from './src/screens/ShowGeofencing'
import ShowTicket from './src/screens/ShowTicket'
import Addticket from './src/screens/Addticket'
import ShowGeofenceOnMap from './src/screens/ShowGeofenceOnMap'
import Router from './src/screens/Router'
import Test from './src/screens/Test'
import ForgetPassword from './src/screens/ForgetPassword'
import ContactUs from './src/screens/ContactUs'
import GeofencingNew from './src/screens/GeofencingNew';
import Safemode from './src/screens/Safemode';
import AccountScreen from './src/screens/AccountScreen';
import ChangePassword from './src/screens/ChangePassword';
import TransactionScreen from './src/screens/TransactionScreen';


const AppNavigator = createStackNavigator({

  Router: {
    screen: Router,
    navigationOptions:{
      header: null
    }
  },
    Safemode: {
    screen: Safemode,
    navigationOptions:{
      header: null
    }
  },
  ShowGeofencing: {
    screen: GeofencingNew,
    navigationOptions:{
      header: null
    }
  },  
  ContactUs: {
    screen: ContactUs,
    navigationOptions:{
      header: null
    }
  },
  Login: {
    screen: Login,
    navigationOptions:{
      header: null
    }
  },

  AddGeofnecing: {
    screen: AddGeofnecing,
    navigationOptions:{
      header: null
    }
  },
  
  ShowGeofenceOnMap: {
    screen: ShowGeofenceOnMap,
    navigationOptions:{
      header: null
    }
  },
  ForgetPassword: {
    screen: ForgetPassword,
    navigationOptions:{
      header: null
    }
  },
  
  
  Addticket: {
    screen: Addticket,
    navigationOptions:{
      header: null
    }
  },
  
  
  ShowTicket: {
    screen: ShowTicket,
    navigationOptions:{
      header: null
    }
  },
  


 
  LocationHistory: {
    screen: LocationHistory,
    navigationOptions:{
      header: null
    }
  },


 

  ShowAllDevices: {
    screen: ShowAllDevices,
    navigationOptions:{
      title: "Show All Devices"
    }
  },


  Notifications: {
    screen: Notifications,
    navigationOptions:{
      header: null
    }
  },
  HomeScreenRouter: {
    screen: HomeScreenRouter,
    navigationOptions:{
      header: null
    }
  },  

  VehicleSelect: {
    screen: VehicleSelect,
    navigationOptions:{
      header: null
    }
  },
  EngineOnOff: {
    screen: EngineOnOff,
    navigationOptions:{
      header: null
    }
  },
  
  Speed: {
    screen: Speed,
    navigationOptions:{
      header: null
    }
  },

  Movementalert: {
    screen: Movementalert,
    navigationOptions:{
      header: null
    }
  },

  Setting: {
    screen: Setting,
    navigationOptions:{
      header: null
    }
  },

  ChangePassword: {
    screen: ChangePassword,
    navigationOptions:{
      header: null
    }
  },

  AccountScreen: {
    screen: AccountScreen,
    navigationOptions:{
      header: null
    }
  },

  TransactionScreen: {
    screen: TransactionScreen,
    navigationOptions:{
      header: null
    }
  },


});

export default createAppContainer(AppNavigator);
// export default () =>{
//   <Root>
//     <AppNavigator />
//   </Root>;
//   }