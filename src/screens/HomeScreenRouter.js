import React, { Component } from "react";
import {Dimensions} from 'react-native';
import Home from './Home'
import SideBar from './Sidebar'

const width = Dimensions.get("screen").width;
import { createDrawerNavigator } from "react-navigation";
const HomeScreenRouter = createDrawerNavigator(

  {
    Home: {
      screen: Home,
      navigationOptions: {
        title: "Home",
      }, 
    }, 
  },     
  {
    drawerWidth:(width * 0.83),
    contentComponent: ({navigation}) => <SideBar navigation={navigation}  />
  },

 );
export default HomeScreenRouter;