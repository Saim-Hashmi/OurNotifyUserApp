import React from 'react';
import { AsyncStorage, StyleSheet, Text, View, Image, Dimensions, TouchableOpacity, Keyboard } from 'react-native';
import AutoHeightImage from 'react-native-auto-height-image';
import { Item, Input, Content, Container, Form, Button, Icon, Spinner, Root, Toast } from 'native-base';
import { ProgressDialog } from 'react-native-simple-dialogs';
import * as Font from 'expo-font';
import {
  BallIndicator,
  BarIndicator,
  DotIndicator,
  MaterialIndicator,
  PacmanIndicator,
  PulseIndicator,
  SkypeIndicator,
  UIActivityIndicator,
  WaveIndicator,
} from 'react-native-indicators';

import api from '../utils/api'
import { lang } from 'moment';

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


      Toast.show({
        text: "User name is empty",
        textStyle: { fontFamily: "f_nxlight", marginTop: 30 },
        position: "top",
        type: "danger",
        duration: 2000
      })
      return
    }
    if (password == '') {


      Toast.show({
        text: "Password is empty",
        textStyle: { fontFamily: "f_nxlight", marginTop: 30 },
        position: "top",
        type: "danger",
        duration: 2000
      })
      return
    }
    this.setState({ progressVisible: true })
    var myParams = 'tab=login&username=' + username + '&password=' + password;
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url = 'http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
    http.open('POST', url, true);
    http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
    http.onreadystatechange = function () {//Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {

        ref.setState({ progressVisible: false })
        ojson = JSON.parse(http.response)

        // alert(http.response)

        if (ojson.status == 0) {
          AsyncStorage.setItem("userdata", JSON.stringify(ojson.details))
          if (ojson.details.status == 1) {
            //alert(ojson.status)
            AsyncStorage.setItem("islogin", "1")
            ref.props.navigation.replace('VehicleSelect')
          } else if (ojson.details.status == 2) {
            alert("account is disable")
          } else if (ojson.details.status == 3) {
            alert("your account is suspended due to none payment")
          } else if (ojson.details.status == 0) {
            alert("your account is  banned")
          }
        } else {
          // alert("")
          Toast.show({
            text: "Username or password is invalid",
            textStyle: { fontFamily: "f_nxlight", marginTop: 30 },
            position: "top",
            type: "danger",
            duration: 2000
          })
        }
      }

    }
    http.send(myParams);

  }
  render() {
    let Value = this.state.lang

    if (!this.state.fontLoaded) return <View />
    return (
      <Root style={{ paddingTop: 20 }}>
        <Container style={styles.container}>

          <Image style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }} source={require('../imgs/blue_grad.png')}></Image>

            

          <Content style={{ width: '100%' }}>
          
          <TouchableOpacity style={{alignSelf:'flex-end',}}
                onPress={() => {

                  this.setState({ lang: !this.state.lang })
                  AsyncStorage.setItem('language', '' + JSON.stringify(!this.state.lang))
                  // this.props.navigation.replace('HomeScreenRouter')
                }}


              >
              
          <Image style={{ width:30,height:30,resizeMode:'contain',marginTop:40,marginRight:15,tintColor:'#fff' }} source={require('../imgs/translate.png')}></Image>
          </TouchableOpacity>
            <AutoHeightImage
              width={width - 150}
              style={{  marginTop: 0, alignSelf: 'center',resizeMode:'contain' }} source={require('../imgs/full_app_icon.png')}></AutoHeightImage>
            
            <View style={{ marginLeft: 20, marginRight: 20, marginTop: 40 }}>


              <View style={{ borderColor: 'transparent', marginTop: 20 }}>
                <Item style={{ borderColor: 'transparent', borderRadius: 8, marginLeft: 7, marginRight: 7, backgroundColor: '#ffeecc' }}>
                  <Icon name='person' style={{ marginLeft: 10 }}></Icon>
                  <View style={{ borderColor: '#000', borderRadius: 8, borderWidth: 2, top: -3, left: -5, height: '100%', width: '103%', position: 'absolute' }}></View>

                  <Input onChangeText={username => {

                    this.setState({ username })

                  }}
                    keyboardType='phone-pad'
                    style={{ fontFamily: 'f_nxlight' }}
                    placeholder={api.print('ContactNo', Value)} />

                </Item>

              </View>

              <View style={{ borderColor: 'transparent', marginTop: 20 }}>
                <Item style={{ borderColor: 'transparent', borderRadius: 8, marginLeft: 7, marginRight: 7, backgroundColor: '#ffeecc' }}>
                  <Icon name='lock' style={{ marginLeft: 10 }}></Icon>
                  <View style={{ borderColor: '#000', borderRadius: 8, borderWidth: 2, top: -3, left: -5, height: '100%', width: '103%', position: 'absolute' }}></View>

                  <Input onChangeText={password => {

                    this.setState({ password })

                  }}
                    style={{ fontFamily: 'f_nxlight' }}
                    placeholder={api.print('Password', Value)}
                    secureTextEntry={true}
                  />

                </Item>

              </View>
            </View>

            {this.state.progressVisible && <BarIndicator color='#fff' style={{ marginTop: 20, }} />}

            {!this.state.progressVisible &&
              <Button transparent onPress={() => {
                Keyboard.dismiss()
                this.login(this, this.state.username, this.state.password);

              }} style={{ marginLeft: 'auto', marginRight: 'auto', marginTop: 20, borderColor: '#7a8eba', borderRadius: 7, borderWidth: 1, width: 100, justifyContent: 'center', alignItems: 'center' }}>



                <Text style={{ color: '#fff', fontFamily: 'f_nxbold' }}>{api.print('LOGIN', Value)}</Text>
              </Button>
            }
            <View flexDirection='row' transparent style={{ marginLeft: 'auto', marginRight: 'auto', marginTop: 20, paddingLeft: 40, paddingRight: 40 }}>
              <TouchableOpacity onPress={() => {
                this.props.navigation.navigate('ForgetPassword')
              }}>
                <Text style={{ color: '#fff', fontFamily: 'f_nxlight' }}>{api.print('ForgetPassword', Value)}</Text>

              </TouchableOpacity>
              <Text style={{ color: '#fff', fontFamily: 'f_nxlight' }}>  |  </Text>
              <TouchableOpacity
                onPress={() => {
                  this.props.navigation.navigate('ContactUs')
                }}


              >
                <Text style={{ color: '#f5d10a', fontFamily: 'f_nxlight' }}>{api.print('Support', Value)}</Text>
              </TouchableOpacity>
              


              {/* f5d10a */}
            </View>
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

          </Content>
          <Text style={{color:'#fff',textAlign:'center',fontSize:12,marginBottom:10}}>Powered By:<Text style={{color:'#fff',textAlign:'center',fontFamily:'f_nxbold',fontSize:12}}> MediaDoctorz Pvt. Ltd.</Text> </Text>

        </Container>

      </Root>
    );
  }
}

const styles = StyleSheet.create({
  container: {


    alignItems: 'center',

  },
});
