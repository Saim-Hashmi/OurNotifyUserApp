import React, { Component } from "react";
import {
  AppRegistry,

  StatusBar,
  ActivityIndicator,
Image,
  StyleSheet, // CSS-like styles
  KeyboardAvoidingView,Dimensions, Keyboard,
  View // Container component
} from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import AutoHeightImage from 'react-native-auto-height-image';
import { Icon, Input, ScrollView, Button, Box, List, Spinner, Toast, HStack, VStack, Center, Heading } from 'native-base';
import Axios from 'axios';
import api from '../utils/api'

import Constants from 'expo-constants';
import * as Font from 'expo-font';
const width = Dimensions.get('window').width


export default class ChangePassword extends Component {
  constructor() {
    super();
    this.state = {
      oldpass: '', 
      password: '', 
      confirmpass: '',
      userId: ''

    };
  }

  componentDidMount(){
    Font.loadAsync({
      "f_bold": require('../../assets/fonts/Cairo-Bold.ttf'),
      "f_nxbold": require('../../assets/fonts/Nexa_bold.otf'),
      "f_nxlight": require('../../assets/fonts/Nexa_Light.otf'),
      "f_regular": require('../../assets/fonts/Cairo-Regular.ttf'),
      "f_light": require('../../assets/fonts/Cairo-Light.ttf'),
  
    }).then(()=>{
      this.setState({ fontLoaded: true })
    })    

    AsyncStorage.getItem("userdata").then((val) => {

        json = JSON.parse(val)
        console.log('Device:==>> ' + val);  
        this.setState({ userId: json.id })
  
      })
}

  
  render() {

    if (!this.state.fontLoaded) return <Box flex={1} bg="white" />
    return (
        <View style={{ flex: 1 }}>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Box flex={1} bg="#f6f6f6">
        <StatusBar
               backgroundColor="#e7eff1"
               barStyle="dark-content"
            />

            <Image style={{position:'absolute',top:0,bottom:0,left:0,right:0}} source={require('../imgs/blue_grad.png')}></Image>

            <Box alignItems="center" mb={5}>
            <AutoHeightImage
              width={width - 200}
              style={{ resizeMode: 'contain', marginTop: 35, }} source={require('../imgs/ournotify_ovl.png')}></AutoHeightImage>

          </Box>

          <Button variant="unstyled" onPress={() => {

            this.props.navigation.replace('HomeScreenRouter')

          }} style={{ position: 'absolute', marginTop: 35 }}>
            <Icon as={Icon} name='arrow-back' color="white" />
          </Button>


          <ScrollView showsVerticalScrollIndicator={false} flex={1} mx={5}>

            <Image source={require('../imgs/1.png')}
              style={{ resizeMode: 'contain', width: 150, height: 150, alignSelf: 'center', marginTop: 30, marginBottom: 50 }}
            />

            <VStack space={4}>
              <Box bg="white" rounded="md" px={3}>
                <HStack alignItems="center">
                  <Icon as={Icon} name='key' size={5} />
                  <Input
                    value={this.state.oldpass}
                    variant="unstyled"
                    flex={1}
                    style={{ fontFamily: 'f_nxlight' }}
                    placeholder='Old Password'
                    secureTextEntry={true}
                    onChangeText={oldpass => this.setState({ oldpass })}
                  />
                </HStack>
              </Box>

              <Box bg="white" rounded="md" px={3}>
                <HStack alignItems="center">
                  <Icon as={Icon} name='key' size={5} />
                  <Input
                    value={this.state.password}
                    variant="unstyled"
                    flex={1}
                    style={{ fontFamily: 'f_nxlight' }}
                    placeholder='New Password'
                    secureTextEntry={true}
                    onChangeText={password => this.setState({ password })}
                  />
                </HStack>
              </Box>

              <Box bg="white" rounded="md" px={3}>
                <HStack alignItems="center">
                  <Icon as={Icon} name='key' size={5} />
                  <Input
                    value={this.state.confirmpass}
                    variant="unstyled"
                    flex={1}
                    style={{ fontFamily: 'f_nxlight' }}
                    placeholder='Confirm Password'
                    secureTextEntry={true}
                    onChangeText={confirmpass => this.setState({ confirmpass })}
                  />
                </HStack>
              </Box>

              <Button
                onPress={() => { this.updatePassword(this) }}
                bg="#ffbe2f"
                rounded="md"
                mt={4}
                mb={10}
              >
                <Text style={{ color: '#000', fontFamily: 'f_nxlight' }}>Change Password</Text>
              </Button>
            </VStack>
          </ScrollView>


        </Box>
      </KeyboardAvoidingView>
      </View>
    );
}

updatePassword(ref) {
    Keyboard.dismiss()

    let { oldpass, password, confirmpass, userId } = ref.state;
    if (oldpass.length == 0 || password.length == 0 || confirmpass.length == 0) {
        Toast.show({ title: 'Invalid Password', duration: 2000, status: 'error' })
    } else if (password != confirmpass) {
        Toast.show({ title: 'Password Not Matched', status: 'error', duration: 2000 })
    } else {
        Axios.get('http://ournotify.com/administration/service.php?tab=change_password&cpassword='+oldpass+'&npassword='+password+'&user_id='+userId)
        .then(function (response) {
          console.log('Password: '+JSON.stringify(response.data));
            if(response.data.status == 1){
                Toast.show({ title: 'Password Updated', duration: 2000, status: 'success' })

                ref.setState({
                    oldpass: '', password: '', confirmpass: ''
                })
            }
    
        })
        .catch(function (error) {
          console.log(error);
        });

    }
} //method


}


