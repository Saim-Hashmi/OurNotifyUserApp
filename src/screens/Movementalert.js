/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow
 */

import React, { Component } from 'react';
import { AsyncStorage, Platform, StyleSheet, Text, View, Image, StatusBar, Dimensions, TouchableOpacity } from 'react-native';
import { Item, Icon, Input, Content, Button, Container, List, ListItem, Header, Title, Body, Left, Right, Spinner } from 'native-base';
import * as Font from 'expo-font';

const width = Dimensions.get('window').width
import AutoHeightImage from 'react-native-auto-height-image';
import Axios from 'axios';
import api from '../utils/api';

export default class VehicleSelect extends Component {
  // #1055A9
  static navigationOptions = {

    header: null,

  };


  constructor() {
    super();
    this.state = {
      movement_on: false,
      isLoading: false,
      deviceId: 0,
      lang: false
    }
  }

  componentWillMount() {

    Font.loadAsync({
      "f_bold": require('../../assets/fonts/Cairo-Bold.ttf'),
      "f_regular": require('../../assets/fonts/Cairo-Regular.ttf'),
      "f_light": require('../../assets/fonts/Cairo-Light.ttf'),

    }).then(() => {
      this.setState({ fontLoaded: true })
    })

    // AsyncStorage.getItem("movement_on").
    // then((value)=>{
    // if(value=='1'){
    //   this.setState({ movement_on:true})
    // }else{
    //   this.setState({ movement_on:false})
    // }

    // })
    AsyncStorage.getItem("language").then((val) => {
      if (val != null) {
        var parse = JSON.parse(val)
        this.setState({
          lang: parse
        })
      }
    })


    AsyncStorage.getItem("selected_device").then((val) => {

      json = JSON.parse(val)

      this.setState({ deviceId: json.id, device: json })
      this.getFlags(this, json.id)

    })
  }
  render() {
    let Value = this.state.lang

    return (

      <Container  >
        <Image style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }} source={require('../imgs/blue_grad.png')}></Image>

        <View style={{ alignItems: 'center', marginBottom: 20 }}>
          <AutoHeightImage
            width={width - 200}
            style={{ resizeMode: 'contain', marginTop: 35, }} source={require('../imgs/ournotify_ovl.png')}></AutoHeightImage>

        </View>
        <Button transparent onPress={() => {

          this.props.navigation.goBack();

        }} style={{ position: 'absolute', marginTop: 35 }}>
          <Icon style={{ color: '#fff' }} name='arrow-back'> </Icon>

        </Button>
        {this.state.fontLoaded &&
          <Content style={{ backgroundColor: '#181818' }}>

            <TouchableOpacity onPress={() => {


              // alert(JSON.stringify())
              this.updateMoveFlag(this, '')









            }}>
              <View style={{ width: '100%', justifyContent: 'center', alignItem: 'center', marginTop: 30 }}>
                <Text style={{ textAlign: 'center', color: '#fff', fontSize: 12, fontFamily: 'f_light', marginBottom: 10 }}>{api.print('MovementAlertDeclaration', Value)}</Text>

                <View style={{
                  width: 220, height: 220, borderColor: '#000', borderWidth: 20, borderRadius: 1000,
                  justifyContent: 'center', alignItem: 'center', alignSelf: 'center'
                }}>

                  {this.state.isLoading ? <Spinner /> : (<View>

                    <Text style={{ textAlign: 'center', color: '#fff', fontSize: 25, fontFamily: 'f_regular' }}>{this.state.movement_on ? api.print('TurnOn', Value) : api.print('TurnOff', Value)}</Text>
                    {/* <Text style={{textAlign:'center',color:'#fff',fontSize:12,fontFamily:'f_light'}}> MOVEMENT{this.state.movement_on} ALERT. </Text> */}
                    <Text style={{ textAlign: 'center', color: '#fff', fontSize: 12, fontFamily: 'f_light' }}>{api.print('MovementAlert', Value)}</Text>

                  </View>)}

                </View>

              </View>
            </TouchableOpacity>

          </Content>

        }
        <View style={{ justifyContent: 'center', alignItems: 'center', bottom: 0, position: "absolute", width: '100%' }}>

          <AutoHeightImage style={{}}
            source={require('../imgs/32.png')}
            width={200}

          ></AutoHeightImage>
          <Image
            source={this.state.movement_on ? require('../imgs/lock_off.png') : require('../imgs/lock_on.png')}
            style={{ width: 40, height: 40, resizeMode: 'contain', position: "absolute" }}

          />
        </View>




      </Container>
    );
  }

  updateMoveFlag = (ref, flag)=> {
    this.setState({ isLoading: true })
    url = ''
    let {device} = this.state;
    let deviceId = device.device_id
    // url = 'http://ournotify.com/administration/service.php?tab=update_vehicle&vehicle_id='+ref.state.deviceId+'&movement_alert=0'+(ref.state.movement_alert == true?'0':'1')
    if (this.state.movement_on) {
      url = 'http://ournotify.com/administration/service.php?tab=update_vehicle&vehicle_id=' + ref.state.deviceId + '&movement_alert=1'
      this.assignMovementAlert(deviceId,true)
    } else {
      url = 'http://ournotify.com/administration/service.php?tab=update_vehicle&vehicle_id=' + ref.state.deviceId + '&movement_alert=0'
      this.assignMovementAlert(deviceId,false)
    }
    // console.log('alert    ' + url)
    Axios.get(url).then((response) => {
      //  alert(JSON.stringify(response.data))
      if (response.data.status == '1') {
        // AsyncStorage.setItem("movement_on",flag)
        // ref.setState({movement_on:flag=='0'?false:true,isLoading:false})
        this.getFlags(ref, ref.state.deviceId)
      }
    })

  }
  getFlags(ref, id) {
    this.setState({ isLoading: true })
    url = 'http://ournotify.com/administration/service.php?tab=alert_settings&vehicle_id=' + id
    Axios.get(url).then((response) => {
      // alert(JSON.stringify(response.data))

      if (response.data.status == '0') {
        data = response.data.data
        data = data.length > 0 ? data[0] : null;
        // alert()
        console.log('alert +' + JSON.stringify(data))
        this.setState({ isLoading: false, movement_on: data.movement_alert == '0' ? true : false })
      }
    })

  }
  assignMovementAlert = ( traccarDeviceId,shouldAssign) => {


    // this.setState({ progressVisible: true })
    fields = { deviceId: traccarDeviceId, attributeId: 6 }
    json = JSON.stringify(fields)
    var myParams = 'tab=traccar_custom&url=http://ournotify.com:8082/api/permissions&fields=' + json;
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url = 'http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
    // alert("ACTION: "+shouldAssign)
    http.open(shouldAssign?'POST':'DELETE', url, true);
    
    http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
    http.onreadystatechange = function () {//Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {

        console.log('Assign sdkljsakd: ' + http.response);

        // ref.setState({ progressVisible: false })





      }

    }
    http.send(myParams);

  }
}

