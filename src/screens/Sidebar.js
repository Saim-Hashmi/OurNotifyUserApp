/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow
 */

import React, { Component } from 'react';
import { Platform, StyleSheet, Text, View, Image, Linking, Dimensions, TouchableOpacity, AsyncStorage } from 'react-native';
import { Item, Icon, Input, Content, Button, Container, List, ListItem, Header, Title, Body, Left, Right, Root, Toast } from 'native-base';
import Constants from 'expo-constants';
const width = Dimensions.get('window').width
import * as Font from 'expo-font';
import AutoHeightImage from 'react-native-auto-height-image';
import Axios from 'axios';
import api from '../utils/api'
export default class VehicleSelect extends Component {
  // #1055A9
  static navigationOptions = {
    header: null,

  };

  constructor() {
    super();
    this.state = {
      fontLoaded: false,
      device: {},
      cardata: null,
      address: 'loading...',
      lang: false
    }

  }
  componentWillMount() {
    AsyncStorage.getItem("language").then((val) => {
      if (val != null) {
        var parse = JSON.parse(val)
        this.setState({
          lang: parse
        })

      }
    })
  }
  componentDidMount() {

    AsyncStorage.getItem("selected_device").then((val) => {

      json = JSON.parse(val)

      this.setState({ deviceId: json.id, device: json })
      // this.setState({})
      this.data(this, json.device_id);
      //  this.props.navigation.replace('Home')

    })
    Font.loadAsync({
      "f_nxbold": require('../../assets/fonts/Nexa_bold.otf'),
      "f_nxlight": require('../../assets/fonts/Nexa_Light.otf'),
      "f_regular": require('../../assets/fonts/Cairo-Regular.ttf'),


    }).then(() => {
      this.setState({ fontLoaded: true })
    })
  }

  LogoutOutUser(userId, fcmToken) {
    url = 'http://ournotify.com/administration/service.php?tab=logout_user&user_id=' + userId + '&device_id=' + fcmToken
    console.log('update : ' + url)
    Axios.get(url)
      .then(function (response) {
        console.log('====== res Date1: ' + JSON.stringify(response.data));
      })
      .catch(function (error) {
        console.log(error);
      });
  }


  data(ref, deviceId) {

    var myParams = 'tab=get_device_current_location&deviceid=' + deviceId;
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url = 'http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
    http.open('POST', url, true);
    http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
    http.onreadystatechange = function () {//Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {

        // alert(http.response)
        console.log(http.response);

        ojson = JSON.parse(http.response)
        if (ojson.code == 0) {

          ref.setState({
            cardata: ojson.result
          })


          lat = ojson.result.latitude;
          lng = ojson.result.longitude;
          ref.getAddress(ref, lat, lng)

        }



      }



    }
    http.send(myParams);
  }
  getStatus(data) {
    val = 'unknown'

    isMoving = data.ignition && data.motion

    isIdle = data.ignition && !data.motion
    isParked = !data.ignition && !data.motion

    if (isMoving) {
      val = "Moving"
    }

    if (isIdle) {
      val = "Idle"
    }

    if (isParked) {
      val = "Parked"
    }


    return val
  }
  _handleCall = () => {
    if (this.state.device.call_device == "1") {
      var phoneString = this.state.device.sim_no;
      console.log(phoneString);
      const url = `tel:${phoneString}`;

      Linking.canOpenURL(url)
        .then((supported) => {
          if (supported) {
            return Linking.openURL(url)
              .catch(() => null);
          }
        });
    } else {
      Toast.show({
        text: 'You have to upgrade your package to avail this service',
        duration: 3000, type: 'danger'
      })
    }

  }
  getAddress(ref, lat, lng) {
    // url = "https://api.opencagedata.com/geocode/v1/json?q=" + latlng + "&key=d17716d451e74082944c571c276a5804"
    url = "http://185.247.117.68/nominatim/reverse.php?lat=" + lat + "&lon=" + lng + "&zoom=18&format=json"

    console.log(url);

    Axios.get(url)
      .then((response) => {
        console.log(response);

        if (response.data.display_name != null) {
          address = response.data.display_name
          ref.setState({ address })
        } else {
          ref.setState({ address: 'No Address Found' })
        }

        // old code
        // if (response.data.results.length > 0) {
        //   address = response.data.results[0].formatted
        //   ref.setState({ address })

        // } else {
        //   ref.setState({ address: 'No Address Found' })
        //   // alert(address)
        // }


      })
      .catch(function (error) {
        console.log(error);
      });
  }
  render() {
    let Value = this.state.lang
    return (
      <Root>
        <Container style={{ backgroundColor: '#ffbe2f', }} >
          <Content>
            <View>
              <View style={{
                backgroundColor: "#ffbe2f",
                height: Constants.statusBarHeight,
              }} />

              {this.state.fontLoaded &&
                <View style={{ backgroundColor: '#ffbe2f', flex: 1 }}>
                  {this.state.cardata &&
                    <View>
                      <View style={{ width: "100%", position: 'absolute', top: -10, left: 0, right: 0 }}>
                        <AutoHeightImage
                          width={(width * 0.83)}
                          style={{ resizeMode: 'contain', top: 0 }} source={require('../imgs/19.png')} />

                        <AutoHeightImage
                          width={(width * 0.83)}
                          style={{ resizeMode: 'contain', top: -60 }} source={require('../imgs/20.png')} />


                      </View>

                      <View style={{ borderColor: 'transparent', marginTop: 10, marginLeft: -15, width: (width * .5) }}>
                        <Item style={{ borderColor: 'transparent', borderRadius: 8, marginLeft: 7, marginRight: 7, backgroundColor: '#ffeecc' }}>
                          <View flexDirection='row' style={{ marginTop: 4, marginLeft: 20, marginBottom: 0, alignItems: 'center', justifyContent: 'center' }}>
                            <Image style={{ resizeMode: 'contain', height: 20, width: 20, marginRight: 5, }} source={require('../imgs/ico_wave.png')} />
                            <Text style={{ fontFamily: 'f_nxlight' }} >
                              {this.getStatus(this.state.cardata.attributes)}
                            </Text>
                            <Image style={{ resizeMode: 'contain', height: 20, width: 20, marginLeft: 5, marginRight: 5 }} source={require('../imgs/ico_speed.png')} />


                            <Text style={{ fontFamily: 'f_nxlight' }} >
                              {this.state.cardata.speed.toFixed(2)} km/h
                  </Text>
                          </View>
                          <View style={{ borderColor: '#000', borderRadius: 8, borderWidth: 2, top: 4, left: -2, height: '100%', width: '103%', position: 'absolute' }}></View>



                        </Item>

                      </View>

                      <View style={{ marginTop: 5 }}>
                        <Text style={{ fontSize: 37, marginLeft: 15, color: "#eee", fontFamily: 'f_nxbold', color: '#000', position: 'absolute' }}>{this.state.device.name}</Text>
                        <Text style={{ fontSize: 37, marginLeft: 15, marginTop: -3, color: "#eee", fontFamily: 'f_nxbold' }}>{this.state.device.name}</Text>

                      </View>
                      <View style={{ borderColor: 'transparent', marginTop: -4, marginLeft: -15, width: (width * .65) }}>
                        <Item style={{ borderColor: 'transparent', borderRadius: 8, marginLeft: 7, marginRight: 7, backgroundColor: '#ffeecc' }}>
                          <View flexDirection='row' style={{ marginLeft: 20, marginBottom: 0, marginTop: 5, alignItems: 'center', justifyContent: 'center' }}>
                            <Icon name='pin' style={{ fontSize: 20, resizeMode: 'contain' }} ></Icon>


                            <Text numberOfLines={1} style={{ fontSize: 13, marginLeft: 5, fontFamily: 'f_nxlight' }}>
                              {this.state.address.length > 25 ? this.state.address.substring(0, 25) + '..' : this.state.address}
                            </Text>
                          </View>
                          <View style={{ borderColor: '#000', borderRadius: 8, borderWidth: 2, top: 4, left: -2, height: '100%', width: '103%', position: 'absolute' }}></View>




                        </Item>

                      </View>



                      <View style={{ justifyContent: 'center', alignItems: 'flex-end', marginTop: 5 }}>
                        <AutoHeightImage
                          width={(width - 100)} style={{ resizeMode: 'contain', marginRight: 20 }} source={{ uri: this.state.device.model_image + "_1.png" }} />
                      </View>

                    </View>
                  }
                  <List style={{ marginLeft: 15, marginRight: 15, borderBottomColor: '#000000', marginTop: 55 }}>


                    <ListItem icon onPress={() => {

                      this.props.navigation.replace('VehicleSelect');

                    }} style={{ borderBottomColor: 'transparent', marginTop: -15 }}   >

                      <Left>

                        <Image style={{ resizeMode: 'contain', width: 25, height: 25 }} source={require('../imgs/2.png')} />

                      </Left>
                      <Body style={{ borderBottomColor: 'transparent' }}>
                        <Text style={{ color: '#041B5D', fontFamily: 'f_nxlight', fontSize: 17 }}> {api.print('SELECTDEVICES', Value)}</Text>
                      </Body>
                      <Right style={{ borderBottomColor: 'transparent' }}>
                        <Image style={{ width: 15, height: 15, resizeMode: 'contain', justifyContent: 'center' }} source={require('../imgs/dotted_arrow.png')} />
                      </Right>

                    </ListItem>
                    <ListItem icon style={{ borderBottomColor: 'transparent' }}
                      onPress={() => {
                        this.props.navigation.navigate('ShowAllDevices')
                      }}
                    >
                      <Left>
                        <Image style={{ resizeMode: 'contain', width: 25, height: 25 }} source={require('../imgs/3.png')} />

                      </Left>
                      <Body style={{ borderBottomColor: 'transparent' }}>
                        <Text style={{ color: '#041B5D', fontFamily: 'f_nxlight', fontSize: 17 }}> {api.print('SHOWALLDEVICES', Value)}</Text>
                      </Body>
                      <Right style={{ borderBottomColor: 'transparent' }} >
                        <Image style={{ width: 15, height: 15, resizeMode: 'contain', justifyContent: 'center' }} source={require('../imgs/dotted_arrow.png')} />
                      </Right>
                    </ListItem>
                    <ListItem icon style={{ borderBottomColor: 'transparent' }}
                      onPress={() => {
                        this.props.navigation.navigate('Notifications')
                      }}
                    >
                      <Left>
                        <Image style={{ resizeMode: 'contain', width: 25, height: 25 }} source={require('../imgs/4.png')} />

                      </Left>
                      <Body style={{ borderBottomColor: 'transparent' }}>
                        <Text style={{ color: '#041B5D', fontFamily: 'f_nxlight', fontSize: 17 }}> {api.print('NOTIFICATION', Value)}</Text>
                      </Body>
                      <Right style={{ borderBottomColor: 'transparent' }}>
                        <Image style={{ width: 15, height: 15, resizeMode: 'contain', justifyContent: 'center' }} source={require('../imgs/dotted_arrow.png')} />
                      </Right>
                    </ListItem>

                    <ListItem icon onPress={() => {

                      this.props.navigation.navigate('Setting');

                    }} style={{ borderBottomColor: 'transparent' }}   >
                      <Left>
                        <Image style={{ resizeMode: 'contain', width: 25, height: 25 }} source={require('../imgs/6.png')} />

                      </Left>
                      <Body style={{ borderBottomColor: 'transparent' }}>
                        <Text style={{ color: '#041B5D', fontFamily: 'f_nxlight', fontSize: 17 }}> {api.print('SETTINGS', Value)}</Text>
                      </Body>
                      <Right style={{ borderBottomColor: 'transparent' }}>
                        <Image style={{ width: 15, height: 15, resizeMode: 'contain', justifyContent: 'center' }} source={require('../imgs/dotted_arrow.png')} />
                      </Right>
                    </ListItem>

                    {/* <ListItem icon onPress={() => {

                this.props.navigation.navigate('Safemode');

              }} style={{ borderBottomColor: 'transparent' }}   >
                <Left>
                  <Image style={{ resizeMode: 'contain', width: 25, height: 25 }} source={require('../imgs/6.png')} />

                </Left>
                <Body style={{ borderBottomColor: 'transparent' }}>
                  <Text style={{ color: '#041B5D', fontFamily: 'f_nxlight', fontSize: 17 }}>SAFEMODE</Text>
                </Body>
                <Right style={{ borderBottomColor: 'transparent' }}>
                  <Image style={{ width: 15, height: 15, resizeMode: 'contain', justifyContent: 'center' }} source={require('../imgs/dotted_arrow.png')} />
                </Right>
              </ListItem> */}
                    <ListItem icon style={{ borderBottomColor: 'transparent' }} onPress={() => {
                      this.props.navigation.navigate('ShowTicket')
                    }}  >
                      <Left>
                        <Image style={{ resizeMode: 'contain', width: 25, height: 25 }} source={require('../imgs/7.png')} />

                      </Left>
                      <Body style={{ borderBottomColor: 'transparent' }}>
                        <Text style={{ color: '#041B5D', fontFamily: 'f_nxlight', fontSize: 17 }}>{api.print('CONTACTSUPPORT', Value)}</Text>
                      </Body>
                      <Right style={{ borderBottomColor: 'transparent' }}>
                        <Image style={{ width: 15, height: 15, resizeMode: 'contain', justifyContent: 'center' }} source={require('../imgs/dotted_arrow.png')} />
                      </Right>
                    </ListItem>

                    {/* <ListItem icon style={{ borderBottomColor: 'transparent' }} onPress={() => {
                this.props.navigation.navigate('ChangePassword')
                  // alert('Change Password')
              }}>
                <Left>
                  <Image style={{ resizeMode: 'contain', width: 25, height: 25 }} source={require('../imgs/7.png')} />

                </Left>
                <Body style={{ borderBottomColor: 'transparent' }}>
                  <Text style={{ color: '#041B5D', fontFamily: 'f_nxlight', fontSize: 17 }}>Change Password</Text>
                </Body>
                <Right style={{ borderBottomColor: 'transparent' }}>
                  <Image style={{ width: 15, height: 15, resizeMode: 'contain', justifyContent: 'center' }} source={require('../imgs/dotted_arrow.png')} />
                </Right>
              </ListItem> */}

                    {Platform.OS == 'android' && <ListItem icon style={{ borderBottomColor: 'transparent' }} onPress={() => {
                      this.props.navigation.navigate('AccountScreen')
                    }}>
                      <Left>
                        <Image style={{ resizeMode: 'contain', width: 25, height: 25 }} source={require('../imgs/ic_buysub.png')} />

                      </Left>
                      <Body style={{ borderBottomColor: 'transparent' }}>
                        <Text style={{ color: '#041B5D', fontFamily: 'f_nxlight', fontSize: 17 }}>{api.print('BUYSUBSCRIPTION', Value)}</Text>
                      </Body>
                      <Right style={{ borderBottomColor: 'transparent' }}>
                        <Image style={{ width: 15, height: 15, resizeMode: 'contain', justifyContent: 'center' }} source={require('../imgs/dotted_arrow.png')} />
                      </Right>
                    </ListItem>}



                    <ListItem icon style={{ borderBottomColor: 'transparent' }} onPress={() => {
                      this.setState({ lang: !this.state.lang })
                      AsyncStorage.setItem('language', '' + JSON.stringify(!this.state.lang))
                      this.props.navigation.replace('HomeScreenRouter')


                    }}>
                      <Left>
                        <Image style={{ resizeMode: 'contain', width: 25, height: 25, tintColor: '#062c7d' }} source={require('../imgs/translate.png')} />

                      </Left>
                      <Body style={{ borderBottomColor: 'transparent' }}>
                        <Text style={{ color: '#041B5D', fontFamily: 'f_nxlight', fontSize: 17 }}>{api.print('LANGUAGE', Value)}</Text>
                      </Body>
                      <Right style={{ borderBottomColor: 'transparent' }}>
                        <Image style={{ width: 15, height: 15, resizeMode: 'contain', justifyContent: 'center' }} source={require('../imgs/dotted_arrow.png')} />
                      </Right>
                    </ListItem>

                  </List>


                  <AutoHeightImage
                    width={(width * 0.83)}
                    style={{ marginTop: 15 }}
                    source={require('../imgs/9.png')}

                  />

                  <View flexDirection='row' style={{ width: '100%', justifyContent: 'center', alignItems: 'center', justifyContent: 'center', marginTop: 7 }} >

                    <View style={{ width: '33%', textAlign: 'center', alignItems: 'center', justifyContent: 'center' }}>
                      <TouchableOpacity
                        onPress={() => {
                          if (this.state.device.engine == "1") {
                            this.props.navigation.navigate('EngineOnOff');
                          } else {
                            Toast.show({
                              text: 'You have to upgrade your package to avail this service',
                              duration: 3000, type: 'danger'
                            })
                          }
                          // 

                        }}
                      >
                        <Image style={{ resizeMode: 'contain', width: 30, height: 30, alignSelf: 'center' }} source={require('../imgs/8.png')} />
                        <Text style={{ fontSize: 8, justifyContent: 'center', alignItems: 'center', textAlign: 'center', fontFamily: 'f_nxlight', lineHeight: 10, }}> {api.print('EngineONOFF', Value)}</Text>

                      </TouchableOpacity>
                    </View>
                    <View style={{ width: '33%', textAlign: 'center', alignItems: 'center', justifyContent: 'center' }}>
                      <TouchableOpacity
                        onPress={() => {

                          if (this.state.device.movement == "1") {
                            this.props.navigation.navigate('Movementalert');
                          } else {
                            Toast.show({
                              text: 'You have to upgrade your package to avail this service',
                              duration: 3000, type: 'danger'
                            })
                          }

                        }}
                      >
                        <Image style={{ resizeMode: 'contain', width: 50, height: 30, alignSelf: 'center' }} source={require('../imgs/ico_movement.png')} />
                        <Text style={{ fontSize: 8, justifyContent: 'center', alignItems: 'center', textAlign: 'center', fontFamily: 'f_nxlight', lineHeight: 10, }}>{api.print('MovementAlert', Value)}</Text>

                      </TouchableOpacity>
                    </View>
                    <View style={{ width: '33%', resizeMode: 'center', textAlign: 'center', alignItems: 'center', justifyContent: 'center' }}>
                      <TouchableOpacity
                        onPress={() => {
                          if (this.state.device.speed == "1") {
                            this.props.navigation.navigate('Speed');
                          } else {
                            Toast.show({
                              text: 'You have to upgrade your package to avail this service',
                              duration: 3000, type: 'danger'
                            })
                          }

                        }}
                      >
                        <Image style={{ resizeMode: 'contain', width: 30, height: 30, alignSelf: 'center' }} source={require('../imgs/11.png')} />
                        <Text style={{ fontSize: 8, justifyContent: 'center', alignItems: 'center', textAlign: 'center', fontFamily: 'f_nxlight', lineHeight: 10, }}>{api.print('SpeedLimit', Value)} </Text>

                      </TouchableOpacity>
                    </View>

                  </View>
                  <View flexDirection='row' style={{ width: '100%', justifyContent: "center", marginTop: 7 }} >
                    <View style={{ width: '33%', alignItems: 'center', justifyContent: 'center' }}>
                      <TouchableOpacity style={{ alignItems: 'center', justifyContent: 'center' }}
                        onPress={this._handleCall}
                      >
                        <Image style={{ resizeMode: 'contain', width: 25, height: 25 }} source={require('../imgs/ico_phone_call.png')} />
                        <Text style={{ fontSize: 8, fontFamily: 'f_nxlight', lineHeight: 10, textAlign: 'center' }}>{api.print('CallToDevice', Value)}</Text>
                      </TouchableOpacity>
                    </View>
                    <View style={{ width: '33%', resizeMode: 'center', textAlign: 'center', alignItems: 'center', justifyContent: 'center', alignSelf: 'center' }}>
                      <TouchableOpacity style={{ textAlign: 'center', alignItems: 'center', justifyContent: 'center' }}
                        onPress={() => {
                          this.props.navigation.navigate('ShowGeofencing')
                        }}>
                        <Image style={{ resizeMode: 'contain', width: 30, height: 30 }} source={require('../imgs/13.png')} />
                        <Text style={{ fontSize: 8, fontFamily: 'f_nxlight', lineHeight: 10, textAlign: 'center' }}>{api.print('OnLocationAlert', Value)}</Text>

                      </TouchableOpacity>
                    </View>
                    <TouchableOpacity
                      style={{ width: '33%' }}
                      onPress={() => {
                        this.props.navigation.navigate('LocationHistory');
                      }}
                    >
                      <View style={{ resizeMode: 'center', textAlign: 'center', alignItems: 'center', justifyContent: 'center' }}>
                        <Image style={{ resizeMode: 'contain', width: 30, height: 30 }} source={require('../imgs/ico_loc_history.png')} />
                        <Text style={{ fontSize: 8, fontFamily: 'f_nxlight', lineHeight: 10, textAlign: 'center' }}>{api.print('LocationHistory', Value)}</Text>

                      </View>
                    </TouchableOpacity>


                  </View>



                  <Button block onPress={() => {
                    AsyncStorage.getItem("userdata").
                      then((val) => {
                        json = JSON.parse(val)
                        this.setState({ userId: json.id })

                        AsyncStorage.getItem("usrToken").
                          then((val) => {
                            if (val != null) {
                              this.LogoutOutUser(json.id, val)
                            } else {
                              this.LogoutOutUser(json.id, "")
                            }
                          })
                      })

                    this.props.navigation.replace('Login');
                    AsyncStorage.setItem('islogin', "0")
                    AsyncStorage.setItem('selected_device', "0")

                  }
                  } style={{ backgroundColor: '#ffbe2f', borderColor: '#000', borderRadius: 4, borderWidth: 1, marginLeft: 15, marginRight: 15, marginTop: 10, marginBottom: 10 }} >
                    <Text style={{ fontFamily: 'f_nxlight', fontSize: 18 }}>{api.print('LOGOUT', Value)}</Text>
                  </Button>


                    <Text style={{color:'#062c7d',textAlign:'center',fontSize:12,marginBottom:10}}>Powered By:<Text style={{color:'#062c7d',textAlign:'center',fontFamily:'f_nxbold',fontSize:12}}> MediaDoctorz Pvt. Ltd.</Text> </Text>


                </View>
              }

              <Image style={{ position: 'absolute', resizeMode: 'contain', width: 50, height: 50, right: 20, top: 35 }} source={require('../imgs/1.png')}></Image>
            </View>
          </Content>
        </Container>

      </Root>

    );
  }
}

