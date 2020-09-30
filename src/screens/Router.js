import React from 'react';
import {AsyncStorage, StyleSheet, Text, View ,Image,Dimensions,TextInput,NetInfo,I18nManager} from 'react-native';
import AutoHeightImage from 'react-native-auto-height-image';
import { Item, Input, Content,Container, Form, Button, Icon } from 'native-base';
const width = Dimensions.get('window').width

export default class Login extends React.Component {
  constructor(){
    super()
    this.state={
      username:'',
      password:'',
      
    }
  }
  componentDidMount(){
    // this.props.navigation.navigate('Login')
    // if(true) return
    AsyncStorage.getItem("islogin").
    then((value)=>{
      // alert(value)
      if(value=="1"){
        NetInfo.getConnectionInfo().then((connectionInfo) => {
          if (connectionInfo.type == 'none') {
            // this.openSmsUrl(this.state.device.sim_no, action == "0" ? '222#' : '333#')
            this.props.navigation.replace('Safemode')
    
          }else{
            AsyncStorage.getItem("selected_device").
            then((value)=>{
              if(value != null){               
                this.props.navigation.replace('HomeScreenRouter')
              }else{
                this.props.navigation.replace('VehicleSelect')
              }
            })   
          }
        
        })
                  
      }else{
        this.props.navigation.replace('Login')
      }
    })
   
    
}

  render() {
    return (
     <View/>
    );
  }
}

