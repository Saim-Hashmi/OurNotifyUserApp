import React from 'react';
import { StyleSheet, Text, View, Image, Dimensions, Keyboard, Alert,Platform } from 'react-native';
import AutoHeightImage from 'react-native-auto-height-image';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Font from 'expo-font';
import { Icon, Input, Button, Box, VStack, HStack, Pressable } from 'native-base';
import api from '../utils/api';
import {BarIndicator} from 'react-native-indicators';

const width = Dimensions.get('window').width


export default class Login extends React.Component {
  constructor() {
    super()
    this.state = {
      username: '',
      password: '',
      fontLoaded: false,
      progressVisible: false,
      lang: null
    }
  }
  componentDidMount() {
    AsyncStorage.getItem("language").then((val) => {
      if (val != null) {
        var parse = JSON.parse(val)
        this.setState({
          lang: parse
        })
      }
    })

    Font.loadAsync({
      "f_bold": require('../../assets/fonts/Cairo-Bold.ttf'),
      "f_nxbold": require('../../assets/fonts/Nexa_bold.otf'),
      "f_nxlight": require('../../assets/fonts/Nexa_Light.otf'),
      "f_regular": require('../../assets/fonts/Cairo-Regular.ttf'),
      "f_light": require('../../assets/fonts/Cairo-Light.ttf'),

    }).then(() => {
      this.setState({ fontLoaded: true })
    })


  }

  login(ref, username, password) {


    if (username == '') {
      Alert.alert('Error', 'User name is empty');
      return
    }
    if (password == '') {
      Alert.alert('Error', 'Password is empty');
      return
    }
    this.setState({ progressVisible: true })
    var myParams = 'tab=login&username=' + username + '&password=' + password;
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url = 'http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
    http.open('POST', url, true);
    http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
    http.onreadystatechange = function () {
      if (http.readyState == 4) {
        ref.setState({ progressVisible: false })
        if (http.status == 200) {
          let __res = http.response;
          if (typeof __res === 'string' && !__res.trim().startsWith('{') && !__res.trim().startsWith('[')) {
            let __start = __res.indexOf('{');
            let __end = __res.lastIndexOf('}');
            if (__start > -1 && __end > -1) {
              __res = __res.substring(__start, __end + 1);
            }
          }
          let ojson;
          try {
            ojson = JSON.parse(__res);
          } catch (e) {
            console.warn("JSON Parse Error in Login.js", e, http.response);
            return;
          }

          if (ojson.status == 0) {
            AsyncStorage.setItem("userdata", JSON.stringify(ojson.details))
            if (ojson.details.status == 1) {
              AsyncStorage.setItem("islogin", "1")
              ref.props.navigation.replace('VehicleSelect')
            } else if (ojson.details.status == 2) {
              alert("account is disable")
            } else if (ojson.details.status == 3) {
              alert("your account is suspended due to none payment")
            } else if (ojson.details.status == 0) {
              alert("your account is banned")
            }
          } else {
            Alert.alert('Error', 'Username or password is invalid');
          }
        } else {
          Alert.alert('Error', 'Network Error: ' + http.status);
        }
      }
    }
    http.send(myParams);

  }

  render() {
    let Value = this.state.lang

    if (!this.state.fontLoaded) return <View />
    return (
      <Box flex={1}>

        <Image style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }} source={require('../imgs/blue_grad.png')}></Image>



        <VStack flex={1}>
          <HStack justifyContent="flex-end" px={4} pt={10}>
            <Pressable
              onPress={() => {
                this.setState({ lang: !this.state.lang })
                AsyncStorage.setItem('language', '' + JSON.stringify(!this.state.lang))
              }}
            >
              <Image style={{ width: 30, height: 30, resizeMode: 'contain', tintColor: '#fff' }} source={require('../imgs/translate.png')} />
            </Pressable>
          </HStack>

          <AutoHeightImage
            width={width - 150}
            style={{ alignSelf: 'center', resizeMode: 'contain' }} source={require('../imgs/full_app_icon.png')}></AutoHeightImage>

          <VStack space={5} px={5} mt={10}>
            <Box bg="#ffeecc" p={1} rounded="md" borderBottomWidth={2} borderColor="black">
              <HStack space={2} alignItems="center">
                <Icon as={Ionicons} name='person' size="md" color="black" ml={2} />
                <Input
                  onChangeText={username => this.setState({ username })}
                  keyboardType='phone-pad'
                  style={{ fontFamily: 'f_nxlight' }}
                  variant="unstyled"
                  placeholder={api.print('ContactNo', Value)}
                  placeholderTextColor="#888"
                  flex={1}
                />
              </HStack>
            </Box>

            <Box bg="#ffeecc" p={1} rounded="md" borderBottomWidth={2} borderColor="black">
              <HStack space={2} alignItems="center">
                <Icon as={Ionicons} name='lock-closed' size="md" color="black" ml={2} />
                <Input
                  onChangeText={password => this.setState({ password })}
                  style={{ fontFamily: 'f_nxlight' }}
                  variant="unstyled"
                  placeholder={api.print('Password', Value)}
                  placeholderTextColor="#888"
                  secureTextEntry={true}
                  flex={1}
                />
              </HStack>
            </Box>
          </VStack>

          {this.state.progressVisible && <BarIndicator color='#fff' style={{ marginTop: 20, }} />}

          {!this.state.progressVisible && (
            <Button
              onPress={() => {
                Keyboard.dismiss();
                this.login(this, this.state.username, this.state.password);
              }}
              mt={5}
              mx={5}
              bg="transparent"
              borderColor="#7a8eba"
              borderWidth={1}
              rounded="md"
              h={12}
            >
              <Text style={{ color: '#fff', fontFamily: 'f_nxbold' }}>{api.print('LOGIN', Value)}</Text>
            </Button>
          )}

          <HStack justifyContent="center" mt={5} space={4}>
            <Pressable onPress={() => this.props.navigation.navigate('ForgetPassword')}>
              <Text style={{ color: '#fff', fontFamily: 'f_nxlight' }}>{api.print('ForgetPassword', Value)}</Text>
            </Pressable>
            <Text style={{ color: '#fff' }}>|</Text>
            <Pressable onPress={() => this.props.navigation.navigate('ContactUs')}>
              <Text style={{ color: '#f5d10a', fontFamily: 'f_nxlight' }}>{api.print('Support', Value)}</Text>
            </Pressable>
          </HStack>
          {/*             
            <TouchableOpacity style={{alignItems:'center', marginTop:10}}
                onPress={() => {

                  this.setState({ lang: !this.state.lang })
                  AsyncStorage.setItem('language', '' + JSON.stringify(!this.state.lang))
                  // this.props.navigation.replace('HomeScreenRouter')
                }}


              >
                <Text style={{ color: '#f5d10a', fontFamily: 'f_nxlight',borderBottomWidth:0.5, borderBottomColor:'#fff' }}>{api.print('LANGUAGE', Value)}</Text>
              </TouchableOpacity> */}
          <AutoHeightImage width={width} source={require('../imgs/bottom_vector.png')}></AutoHeightImage>
        </VStack>
        <Text style={{ color: '#fff', textAlign: 'center', fontSize: 12, marginBottom: 10 }}>Powered By:<Text style={{ color: '#fff', textAlign: 'center', fontFamily: 'f_nxbold', fontSize: 12 }}> MediaDoctorz Pvt. Ltd.</Text> </Text>
      </Box>


    );
  }
}

const styles = StyleSheet.create({
  container: {

    flex: 1,
    alignItems: 'center',

  },
});
