
import React, { Component } from 'react';
import { AsyncStorage, Platform, StyleSheet, Keyboard, Text, View, Image, StatusBar, Dimensions, TouchableOpacity } from 'react-native';
import { Item, Icon, Input, Content, Button, Container, List, ListItem, Header, Title, Body, Left, Right, Label, Root, Toast } from 'native-base';
import api from '../utils/api'

const width = Dimensions.get('window').width
import AutoHeightImage from 'react-native-auto-height-image';
import { ProgressDialog } from 'react-native-simple-dialogs';
import { TextInput } from 'react-native-gesture-handler';
import { KeyboardAvoidingView } from 'react-native';


export default class VehicleSelect extends Component {
  // #1055A9
  static navigationOptions = {

    header: null,

  };


  constructor() {
    super();
    this.state = {
      progressVisible: false,
      speedLimit: 0,
      speed: 0,
      fields: null,
      lang: null,
      pastSpeed: 0,
    }
  }

  setPastSpeed() {
  
    AsyncStorage.getItem("ps").then((speed) => {
      if (speed != null) {
         var ps = JSON.parse(speed)
        this.setState({ pastSpeed: ps })
      }else{
        this.setState({ pastSpeed: 0 })
      }
    })
  }

  componentWillMount() {
    this.setPastSpeed()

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

      this.setState({ deviceId: json.device_id })
      this.getDeviceData(this, json.device_id)
      this.data(this, json.device_id)


    })

  }
  render() {
    let Value = this.state.lang


    speedLimit = "0";
    if (this.state.fields != null)
      if (this.state.fields.attributes != null)
        if (this.state.fields.attributes.speedLimit != null)
          speedLimit = this.state.fields.attributes.speedLimit
    // console.log(JSON.stringify(this.state.fields));

    return (
      <Root>

        <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding" enabled>
          <Container style={{ backgroundColor: '#181818' }}>
            <ProgressDialog
              visible={this.state.progressVisible}
              title="Checking..."
              message="Please, wait..."
            />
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


            <Content style={{ backgroundColor: '#181818' }}>
              <View style={{ flex: 1 }}>
                <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                  <AutoHeightImage source={require('../imgs/speedometer.png')} width={width - 40} />
                  <Item flexDirection='row' style={{ position: 'absolute', bottom: 140, borderBottomColor: 'transparent', }}>
                    <Text style={{ marginLeft: 10, color: '#fff', fontFamily: 'f_bold', fontSize: 50, }}>{parseFloat(this.state.speed).toFixed(1)}</Text>
                    <Text style={{ color: '#fff', fontFamily: 'f_regular', fontSize: 12, color: '#fea618', marginTop: 20 }}>KM/H</Text>

                  </Item>
                  <View />
                </View>

                <View flexDirection='row' >
                  <View style={{ flex: .33, marginLeft: 20 }}>
                    <View>
                      <View style={{ borderTopColor: '#fea618', borderTopWidth: 5, marginRight: 10 }}>
                        <View />
                      </View>
                      <Text style={{ color: '#fff', fontFamily: 'f_bold', fontSize: 17 }}>
                        {parseFloat(this.state.speed).toFixed(2)} KM/H
</Text>
                      <Text style={{ color: '#5a5a5a', fontFamily: 'f_bold', fontSize: 13, lineHeight: 16}}>
                        {api.print('CurrentSpeedOfVehicle', Value)}
                      </Text>
                    </View>


                  </View>

                  <View style={{ flex: .34, marginLeft: 20 }}>
                    <View>
                      <View style={{ borderTopColor: '#fea618', borderTopWidth: 5, marginRight: 10 }}>
                        <View />
                      </View>
                      <Text style={{ color: '#fff', fontFamily: 'f_bold', fontSize: 17 }}>
                        {parseFloat(speedLimit).toFixed(2)} KM/H
                    </Text>
                      <Text style={{ color: '#5a5a5a', fontFamily: 'f_bold', fontSize: 13, lineHeight: 16 }}>
                        {api.print('CurrentSpeedAlert', Value)}
                      </Text>
                    </View>


                  </View>

                  <View style={{ flex: .33, marginLeft: 20, marginRight: 20 }}>
                    <View>
                      <View style={{ borderTopColor: '#fea618', borderTopWidth: 5, marginRight: 10 }}>
                        <View />
                      </View>
                      <Text style={{ color: '#fff', fontFamily: 'f_bold', fontSize: 17 }}>
                        {this.state.pastSpeed} KM/H
                      </Text>
                      <Text style={{ color: '#5a5a5a', fontFamily: 'f_bold', fontSize: 13, lineHeight: 16 }}>
                        {api.print('PastSpeedAlert', Value)}
                      </Text>
                    </View>


                  </View>
                </View>

                <View flexDirection='row' style={{ backgroundColor: '#fea618', borderRadius: 7, marginLeft: 20, marginRight: 20, marginTop: 30, padding: 5 }}>
                  <View style={{ width: '80%' }}>
                    <Text style={{ color: '#5a5a5a', fontFamily: 'f_bold' }}>{api.print('SetSpeedAlert', Value)}</Text>
                    <View flexDirection='row'>
                      <TextInput value={parseFloat(speedLimit).toFixed(0)}
                        onChangeText={value => {
                          value = value == '' ? "0" : value
                          if (parseInt(value) <= 220) {
                            if (this.state.fields.attributes != null) {
                              this.state.fields.attributes.speedLimit = value
                              t = this.state.fields
                              this.setState({ fields: t, })
                            }
                          }
                        }}
                        keyboardType='numeric' style={{ fontFamily: "f_bold", fontSize: 30, width: 60 }} placeholder='00' />
                      <Text style={{ fontFamily: "f_bold", fontSize: 30 }} >KMH</Text>
                    </View>

                  </View>

                  <View flexDirection='row' style={{ width: '20%', height: '100%', borderLeftColor: '#333', borderLeftWidth: 2, alignItems: 'center', justifyContent: 'center' }}>
                    <TouchableOpacity onPress={() => {        
                      Keyboard.dismiss()                
                      this.updateDeviceData(this, this.state.deviceId, speedLimit)
                    }}>
                      <Icon name='checkmark' style={{ fontSize: 80 }}></Icon>
                    </TouchableOpacity>
                  </View>

                </View>

              </View>

              <View style={{ borderColor: 'transparent', marginTop: 40, marginLeft: 10, marginRight: 10 }}>
                <Item style={{ borderColor: 'transparent', borderRadius: 8, marginLeft: 7, marginRight: 7, backgroundColor: '#ffeecc' }}>
                  <View flexDirection='row' style={{ marginLeft: 20, marginBottom: 3, alignItems: 'center', justifyContent: 'center' }}>


                    <Text numberOfLines={2} style={{ fontSize: 13, marginLeft: 5, fontFamily: 'f_regular', lineHeight: 20 }}>
                      {api.print('TheSpeedScope', Value)}
                    </Text>
                  </View>
                  <View style={{ borderColor: '#000', borderRadius: 8, borderWidth: 2, top: -3, left: -5, height: '100%', width: '103%', position: 'absolute' }}></View>



                </Item>

              </View>
            </Content>


          </Container>
        </KeyboardAvoidingView>

      </Root>
    );
  }


  getDeviceData(ref, deviceId) {
    // deviceId='28'
    this.setState({ progressVisible: true })

    var myParams = 'tab=get_device_data&deviceId=' + deviceId;
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url = 'http://ournotify.com/traccar_service/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
    http.open('POST', url, true);

    http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
    http.onreadystatechange = function () {//Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {

        console.log(http.response);
        // alert(http.response)
        ojson = JSON.parse(http.response)
        ref.setState({ progressVisible: false })

        speedLimit = 0
        if (ojson.result.attributes.speedLimit != null) {
          speedLimit = ojson.result.attributes.speedLimit
        }
        ref.setState({ speedLimit: speedLimit, fields: ojson.result })

      }

    }
    http.send(myParams);

  }

  data(ref, deviceId) {
    // deviceId='28'
    var myParams = 'tab=get_device_current_location&deviceid=' + deviceId;
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url = 'http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
    http.open('POST', url, true);
    http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
    http.onreadystatechange = function () {//Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {
        console.log(http.response);
        ojson = JSON.parse(http.response)
        if (ojson.code == 0) {

          ref.setState({
            speed: ojson.result.speed
          })



        }



      }



    }
    http.send(myParams);
  }



  updateDeviceData(ref, deviceId, speedLimit) {

    // this.setState({progressVisible:true})
    fields = this.state.fields;
    var f = { id: deviceId, attributes: fields.attributes, name: fields.name, uniqueId: fields.uniqueid, category: fields.category }

    var myParams = 'tab=traccar&url=ournotify.com:8082/api/devices/' + deviceId + "&fields=" + JSON.stringify(f);
    console.log(myParams);
    //  if(true) return
    var http = new XMLHttpRequest();
    var url = 'http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
    http.open('POST', url, true);
    http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
    http.onreadystatechange = function () {//Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {

        console.log(http.response);

        ojson = JSON.parse(http.response)
        ref.setState({ progressVisible: false })
        AsyncStorage.getItem('cp').then((val) => {
          AsyncStorage.setItem('cp',JSON.stringify(speedLimit))

          if(val != null){
            AsyncStorage.setItem('ps',val)
            parseValue = JSON.parse(val)
            ref.setState({pastSpeed: parseValue})
          }
        })

        // alert('Speed Alert Set Successfully')
        Toast.show({ text: 'Speed Alert Set Successfully', type: 'success', duration: 3000 })


        //  speedLimit = 0
        //  if(ojson.result.attributes.speedLimit!=null){
        //   speedLimit = ojson.result.attributes.speedLimit
        //  }
        //  ref.setState({speedLimit:speedLimit,fields:ojson.result})

      }

    }
    http.send(myParams);

  }
}


