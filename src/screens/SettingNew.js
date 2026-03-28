
import React, { Component } from 'react';
import {  Text, View, Image, Dimensions, TouchableOpacity, KeyboardAvoidingView, Keyboard } from 'react-native';
import { Icon, Input, ScrollView, Button, Box, List, Spinner, Toast, HStack, VStack, Center, Heading, Spacer } from 'native-base';
import AsyncStorage from '@react-native-async-storage/async-storage';
const width = Dimensions.get('window').width
import AutoHeightImage from 'react-native-auto-height-image';
import Axios from 'axios'
import { Dialog, } from 'react-native-simple-dialogs';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Ionicons from '@expo/vector-icons/Ionicons';
import api from '../utils/api'

const array_notification1 = [
  {
    title: 'App Notification',
    status: true
  },
  {
    title: 'Sms Notification',
    status: false
  },
]

export default class SettingNew extends Component {
  // #1055A9
  static navigationOptions = {

    header: null,

  };

  UNSAFE_componentWillMount() {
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
      console.log("==>>" + val);
      // alert(val)
      this.setState({ deviceId: json.device_id, vehicleId: json.id, device: json })
      this.getDeviceData(this, json.device_id)
      this.getFlags(this, json.id)
      // this.data(this,json.device_id)
    })

    AsyncStorage.getItem("userdata").then((val) => {

      json = JSON.parse(val)
      console.log('Device:==>> ' + val);
      this.setState({ userId: json.id })

    })

  }

  constructor() {
    super();
    this.state = {
      isstarted: false, fields: null,
      ignition: false, geofence: false, speed: false, maintenancealert: false, movement_alert: false, door_alert: false,
      oldpass: '',
      password: '',
      confirmpass: '',
      userId: '',
      dialogeSetting: false,
      lang: null,
      ignition_alert: false,
      ignition_alert_sms: false,
      geofence_alert: false,
      geofence_alert_sms: false,
      speed_alert: false,
      speed_alert_sms: false,
      movement_alert: false,
      movement_alert_sms: false,
      maintenance_alert: false,
      maintenance_alert_sms: false,
      door_alert: false,
      door_alert_sms: false,
      call_notification_alert: false,
      sms_alert_avaiablity: false,
      ignition_purchased: false,
      speed_purchased: false,
      movement_purchased: false,
      geofence_purchased: false,
      maintenance_purchased: false,
      door_purchased: false,

    }
  }


  // // UNSAFE_componentWillMount(){
  // //   AsyncStorage.getItem("isstarted").
  // //   then((value)=>{
  // //   if(value=='1'){
  // //     this.setState({ isstarted:true})
  // //   }else{
  // //     this.setState({ isstarted:false})
  // //   }

  //   })
  //}
  render() {
    let Value = this.state.lang
    maintenanceInterval = "0";

    if (this.state.fields != null)
      if (this.state.fields.attributes != null)
        if (this.state.fields.attributes['maintenance.interval'] != null) {
          maintenanceInterval = this.state.fields.attributes['maintenance.interval']

          maintenanceInterval = (parseFloat(maintenanceInterval) / 1000).toString()
        }
    console.log("maintenanceInterval: " + maintenanceInterval);

    return (
      <View style={{ flex: 1 }}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior='padding'>

          <Dialog
            onTouchOutside={() => { this.setState({ dialogeSetting: false }) }}
            dialogStyle={{ borderRadius: 15 }}
            visible={this.state.dialogeSetting}>

            {this.state.btn == '1' &&
              <View>
                <Text style={{ fontFamily: 'f_nxbold', color: '#333', fontSize: 20, marginBottom: 5 }}>Select Options</Text>
                <View style={{ width: '100%', backgroundColor: '#eee', height: 1 }} />
                <TouchableOpacity style={{ flexDirection: 'row', marginTop: 10, alignItems: 'center' }}
                  onPress={() => {

                    wasEnabled = this.state.ignition_alert
                    this.setState({ ignition_alert: !wasEnabled })
                    this.updateFlags(this, "ignition_alert", wasEnabled ? '0' : '1')

                  }}>
                  <Icon as={FontAwesome} name={'check-circle'} style={{ color: this.state.ignition_alert ? 'green' : 'gray' }}></Icon>
                  <Text style={{ marginLeft: 20, fontSize: 18, fontFamily: 'f_nxlight', color: '#333' }}>App Notification</Text>
                </TouchableOpacity>
                {this.state.ignition_purchased && <TouchableOpacity style={{ flexDirection: 'row', marginTop: 10, alignItems: 'center' }}
                  onPress={() => {
                    wasEnabled = this.state.ignition_alert_sms
                    this.setState({ ignition_alert_sms: !wasEnabled })
                    this.updateFlags(this, "ignition_alert_sms", wasEnabled ? '0' : '1')
                  }}>
                  <Icon as={FontAwesome} name={'check-circle'} style={{ color: this.state.ignition_alert_sms ? 'green' : 'gray' }}></Icon>
                  <Text style={{ marginLeft: 20, fontSize: 18, fontFamily: 'f_nxlight', color: '#333' }}>Sms Notification</Text>
                </TouchableOpacity>}

              </View>
            }

            {this.state.btn == '2' &&
              <View>
                <Text style={{ fontFamily: 'f_nxbold', color: '#333', fontSize: 20, marginBottom: 5 }}>Select Options</Text>
                <View style={{ width: '100%', backgroundColor: '#eee', height: 1 }} />
                <TouchableOpacity style={{ flexDirection: 'row', marginTop: 10, alignItems: 'center' }}
                  onPress={() => {

                    wasEnabled = this.state.geofence_alert
                    this.setState({ geofence_alert: !wasEnabled })
                    this.updateFlags(this, "geofence_alert", wasEnabled ? '0' : '1')


                  }}>
                  <Icon as={FontAwesome} name={'check-circle'} style={{ color: this.state.geofence_alert ? 'green' : 'gray' }}></Icon>
                  <Text style={{ marginLeft: 20, fontSize: 18, fontFamily: 'f_nxlight', color: '#333' }}>App Notification</Text>
                </TouchableOpacity>

                {this.state.geofence_purchased && <TouchableOpacity style={{ flexDirection: 'row', marginTop: 10, alignItems: 'center' }}
                  onPress={() => {
                    wasEnabled = this.state.geofence_alert_sms
                    this.setState({ geofence_alert_sms: !wasEnabled })
                    this.updateFlags(this, "geofence_alert_sms", wasEnabled ? '0' : '1')

                  }}>
                  <Icon as={FontAwesome} name={'check-circle'} style={{ color: this.state.geofence_alert_sms ? 'green' : 'gray' }}></Icon>
                  <Text style={{ marginLeft: 20, fontSize: 18, fontFamily: 'f_nxlight', color: '#333' }}>Sms Notification</Text>
                </TouchableOpacity>}
              </View>
            }

            {this.state.btn == '3' &&
              <View>
                <Text style={{ fontFamily: 'f_nxbold', color: '#333', fontSize: 20, marginBottom: 5 }}>Select Options</Text>
                <View style={{ width: '100%', backgroundColor: '#eee', height: 1 }} />
                <TouchableOpacity style={{ flexDirection: 'row', marginTop: 10, alignItems: 'center' }}
                  onPress={() => {

                    wasEnabled = this.state.speed_alert
                    this.setState({ speed_alert: !wasEnabled })
                    this.updateFlags(this, "speed_alert", wasEnabled ? '0' : '1')


                  }}>
                  <Icon as={FontAwesome} name={'check-circle'} style={{ color: this.state.speed_alert ? 'green' : 'gray' }}></Icon>
                  <Text style={{ marginLeft: 20, fontSize: 18, fontFamily: 'f_nxlight', color: '#333' }}>App Notification</Text>
                </TouchableOpacity>
                {this.state.speed_purchased &&
                  <TouchableOpacity style={{ flexDirection: 'row', marginTop: 10, alignItems: 'center' }}
                    onPress={() => {

                      wasEnabled = this.state.speed_alert_sms
                      this.setState({ speed_alert_sms: !wasEnabled })
                      this.updateFlags(this, "speed_alert_sms", wasEnabled ? '0' : '1')

                    }}>
                    <Icon as={FontAwesome} name={'check-circle'} style={{ color: this.state.speed_alert_sms ? 'green' : 'gray' }}></Icon>
                    <Text style={{ marginLeft: 20, fontSize: 18, fontFamily: 'f_nxlight', color: '#333' }}>Sms Notification</Text>
                  </TouchableOpacity>}
              </View>
            }

            {this.state.btn == '4' &&
              <View>
                <Text style={{ fontFamily: 'f_nxbold', color: '#333', fontSize: 20, marginBottom: 5 }}>Select Options</Text>
                <View style={{ width: '100%', backgroundColor: '#eee', height: 1 }} />
                <TouchableOpacity style={{ flexDirection: 'row', marginTop: 10, alignItems: 'center' }}
                  onPress={() => {

                    wasEnabled = this.state.maintenance_alert
                    this.setState({ maintenance_alert: !wasEnabled })
                    this.updateFlags(this, "maintenance_alert", wasEnabled ? '0' : '1')

                  }}>
                  <Icon as={FontAwesome} name={'check-circle'} style={{ color: this.state.maintenance_alert ? 'green' : 'gray' }}></Icon>
                  <Text style={{ marginLeft: 20, fontSize: 18, fontFamily: 'f_nxlight', color: '#333' }}>App Notification</Text>
                </TouchableOpacity>

                {this.state.maintenance_purchased && <TouchableOpacity style={{ flexDirection: 'row', marginTop: 10, alignItems: 'center' }}
                  onPress={() => {

                    wasEnabled = this.state.maintenance_alert_sms
                    this.setState({ maintenance_alert_sms: !wasEnabled })
                    this.updateFlags(this, "maintenance_alert_sms", wasEnabled ? '0' : '1')

                  }}>
                  <Icon as={FontAwesome} name={'check-circle'} style={{ color: this.state.maintenance_alert_sms ? 'green' : 'gray' }}></Icon>
                  <Text style={{ marginLeft: 20, fontSize: 18, fontFamily: 'f_nxlight', color: '#333' }}>Sms Notification</Text>
                </TouchableOpacity>}
              </View>
            }

            {this.state.btn == '5' &&
              <View>
                <Text style={{ fontFamily: 'f_nxbold', color: '#333', fontSize: 20, marginBottom: 5 }}>Select Options</Text>
                <View style={{ width: '100%', backgroundColor: '#eee', height: 1 }} />
                <TouchableOpacity style={{ flexDirection: 'row', marginTop: 10, alignItems: 'center' }}
                  onPress={() => {

                    wasEnabled = this.state.movement_alert
                    this.setState({ movement_alert: !wasEnabled })
                    this.updateFlags(this, "movement_alert", wasEnabled ? '0' : '1')


                  }}>
                  <Icon as={FontAwesome} name={'check-circle'} style={{ color: this.state.movement_alert ? 'green' : 'gray' }}></Icon>
                  <Text style={{ marginLeft: 20, fontSize: 18, fontFamily: 'f_nxlight', color: '#333' }}>App Notification</Text>
                </TouchableOpacity>

                {this.state.movement_purchased &&
                  <TouchableOpacity style={{ flexDirection: 'row', marginTop: 10, alignItems: 'center' }}
                    onPress={() => {
                      wasEnabled = this.state.movement_alert_sms
                      this.setState({ movement_alert_sms: !wasEnabled })
                      this.updateFlags(this, "movement_alert_sms", wasEnabled ? '0' : '1')
                    }}>
                    <Icon as={FontAwesome} name={'check-circle'} style={{ color: this.state.movement_alert_sms ? 'green' : 'gray' }}></Icon>
                    <Text style={{ marginLeft: 20, fontSize: 18, fontFamily: 'f_nxlight', color: '#333' }}>Sms Notification</Text>
                  </TouchableOpacity>
                }

              </View>
            }

            {this.state.btn == '6' &&
              <View>
                <Text style={{ fontFamily: 'f_nxbold', color: '#333', fontSize: 20, marginBottom: 5 }}>Select Options</Text>
                <View style={{ width: '100%', backgroundColor: '#eee', height: 1 }} />
                <TouchableOpacity style={{ flexDirection: 'row', marginTop: 10, alignItems: 'center' }}
                  onPress={() => {

                    wasEnabled = this.state.door_alert
                    this.setState({ door_alert: !wasEnabled })
                    this.updateFlags(this, "door_alert", wasEnabled ? '0' : '1')


                  }}>
                  <Icon as={FontAwesome} name={'check-circle'} style={{ color: this.state.door_alert ? 'green' : 'gray' }}></Icon>
                  <Text style={{ marginLeft: 20, fontSize: 18, fontFamily: 'f_nxlight', color: '#333' }}>App Notification</Text>
                </TouchableOpacity>
                {this.state.door_purchased &&
                  <TouchableOpacity style={{ flexDirection: 'row', marginTop: 10, alignItems: 'center' }}
                    onPress={() => {

                      wasEnabled = this.state.door_alert_sms
                      this.setState({ door_alert_sms: !wasEnabled })
                      this.updateFlags(this, "door_alert_sms", wasEnabled ? '0' : '1')

                    }}>
                    <Icon as={FontAwesome} name={'check-circle'} style={{ color: this.state.door_alert_sms ? 'green' : 'gray' }}></Icon>
                    <Text style={{ marginLeft: 20, fontSize: 18, fontFamily: 'f_nxlight', color: '#333' }}>Sms Notification</Text>
                  </TouchableOpacity>}
              </View>
            }




          </Dialog>

          <Box flex={1}>
            <Image style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }} source={require('../imgs/blue_grad.png')}></Image>

            <Box alignItems="center" mb={5}>
              <AutoHeightImage
                width={width - 200}
                style={{ resizeMode: 'contain', marginTop: 35, }} source={require('../imgs/ournotify_ovl.png')}></AutoHeightImage>

            </Box>
            <Button variant="unstyled" onPress={() => {

              this.props.navigation.goBack();

            }} style={{ position: 'absolute', marginTop: 35 }}>
              <Icon as={Ionicons} name='arrow-back' color="white" />

            </Button>
            {this.state.isLoading && <Box position="absolute" right={10} top={20}>
              <Spinner color='white' />

            </Box>}
            <ScrollView flex={1} bg="#052a7a">
              <Box>
                <Box bg="#fff" h={0.5} flex={1} />
                <Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 16, marginLeft: 10, paddingRight: Value ? 10 : 0 }}> {api.print('ManageNotifications', this.state.lang)}</Text>
                <Box bg="#fff" h={0.5} flex={1} />
              </Box>
              <View flexDirection='row'>

                <TouchableOpacity onPress={() => {
                  // wasEnabled = this.state.ignition
                  // this.setState({ ignition: !wasEnabled })
                  // this.updateFlags(this, "ignition_alert", wasEnabled ? '0' : '1')

                  this.setState({ dialogeSetting: true, btn: 1 })

                }} style={{ padding: 20, borderRadius: 8, width: '33%', justifyContent: 'center', alignItems: 'center' }}>
                  <Image source={this.state.ignition_alert || this.state.ignition_alert_sms ? require('../imgs/35.png') : require('../imgs/34.png')} style={{ width: 40, height: 40, resizeMode: 'contain' }} />
                  <View style={{ backgroundColor: '#fff', width: '100%', height: 1, marginTop: 10 }}>
                    <View />
                  </View>
                  <Text style={{ color: '#fff', textAlign: 'center', fontFamily: 'f_nxlight' }}>
                    {api.print('IgnitionNotification', Value)}
                  </Text>

                </TouchableOpacity>
                <TouchableOpacity onPress={() => {
                  // wasEnabled = this.state.geofence
                  // this.setState({ geofence: !wasEnabled })

                  // this.updateFlags(this, "geofence_alert", wasEnabled ? '0' : '1')
                  this.setState({ dialogeSetting: true, btn: 2 })

                }} style={{ padding: 20, borderRadius: 8, width: '33%', justifyContent: 'center', alignItems: 'center' }}>
                  <Image source={this.state.geofence_alert || this.state.geofence_alert_sms ? require('../imgs/38.png') : require('../imgs/37.png')} style={{ width: 40, height: 40, resizeMode: 'contain' }} />
                  <View style={{ backgroundColor: '#fff', width: '100%', height: 1, marginTop: 10 }}>
                    <View />
                  </View>
                  <Text style={{ color: '#fff', textAlign: 'center', fontFamily: 'f_nxlight' }}>
                    {api.print('OnLocationNotification', Value)}
                  </Text>

                </TouchableOpacity>

                <TouchableOpacity onPress={() => {

                  if (this.state.device.speed == "1") {
                    //   wasEnabled = this.state.speed
                    // this.setState({ speed: !wasEnabled })

                    // this.updateFlags(this, "speed_alert", wasEnabled ? '0' : '1')
                    this.setState({ dialogeSetting: true, btn: 3 })

                  } else {
                    Toast.show({
                      title: api.print('toosttxt', Value),
                      duration: 3000, status: 'error'
                    })
                  }

                }} style={{ padding: 20, borderRadius: 8, width: '33%', justifyContent: 'center', alignItems: 'center' }}>
                  <Image source={this.state.speed_alert || this.state.speed_alert_sms ? require('../imgs/41.png') : require('../imgs/40.png')} style={{ width: 40, height: 40, resizeMode: 'contain' }} />
                  <View style={{ backgroundColor: '#fff', width: '100%', height: 1, marginTop: 10 }}>
                    <View />
                  </View>
                  <Text style={{ color: '#fff', textAlign: 'center', fontFamily: 'f_nxlight' }}>
                    {api.print('SpeedNotification', Value)}
                  </Text>

                </TouchableOpacity>

              </View>

              <View flexDirection='row'>

                <TouchableOpacity onPress={() => {
                  // wasEnabled = this.state.maintenance_alert
                  // this.setState({ maintenance_alert: !wasEnabled })

                  // this.updateFlags(this, "maintenance_alert", wasEnabled ? '0' : '1')
                  this.setState({ dialogeSetting: true, btn: 4 })


                }} style={{ padding: 20, borderRadius: 8, width: '33%', justifyContent: 'center', alignItems: 'center' }}>
                  <Image source={this.state.maintenance_alert || this.state.maintenance_alert_sms ? require('../imgs/tool_on.png') : require('../imgs/tool_off.png')} style={{ width: 40, height: 40, resizeMode: 'contain' }} />
                  <View style={{ backgroundColor: '#fff', width: '100%', height: 1, marginTop: 10 }}>
                    <View />
                  </View>
                  <Text style={{ color: '#fff', textAlign: 'center', fontFamily: 'f_nxlight' }}>
                    {api.print('MaintenanceNotification', Value)}
                  </Text>

                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => {


                    if (this.state.device.movement == "1") {
                      // wasEnabled = this.state.movement_alert
                      // this.setState({ movement_alert: !wasEnabled })

                      // this.updateFlags(this, "movement_alert", wasEnabled ? '0' : '1')
                      this.setState({ dialogeSetting: true, btn: 5 })

                    } else {
                      Toast.show({
                        title: 'You have to upgrade your package to avail this service',
                        duration: 3000, status: 'error'
                      })
                    }


                  }}

                  style={{ padding: 20, borderRadius: 8, width: '33%', justifyContent: 'center', alignItems: 'center' }}>
                  <Image source={this.state.movement_alert || this.state.movement_alert_sms ? require('../imgs/move_on.png') : require('../imgs/move_off.png')} style={{ width: 45, height: 45, resizeMode: 'contain' }} />
                  <View style={{ backgroundColor: '#fff', width: '100%', height: 1, marginTop: 10 }}>
                    <View />
                  </View>
                  <Text style={{ color: '#fff', textAlign: 'center', fontFamily: 'f_nxlight' }}>
                    {api.print('MovementAlert', Value)}
                  </Text>

                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => {
                    if (this.state.device.door_alert == "1") {
                      // wasEnabled = this.state.door_alert
                      // this.setState({ door_alert: !wasEnabled })

                      // this.updateFlags(this, "door_alert", wasEnabled ? '0' : '1')
                      this.setState({ dialogeSetting: true, btn: 6 })

                    } else {
                      Toast.show({
                        title: 'You have to upgrade your package to avail this service',
                        duration: 3000, status: 'error'
                      })
                    }

                  }}

                  style={{ padding: 20, borderRadius: 8, width: '33%', justifyContent: 'center', alignItems: 'center' }}>
                  <Image source={this.state.door_alert || this.state.door_alert_sms ? require('../imgs/car-door.png') : require('../imgs/car-door_1.png')} style={{ width: 45, height: 45, resizeMode: 'contain' }} />

                  {/* <Image source={require('../imgs/car-door.png')} style={{ width: 45, height: 45, resizeMode: 'contain', tintColor: this.state.movement_alert ? '#fff' : '' }} /> */}

                  <View style={{ backgroundColor: '#fff', width: '100%', height: 1, marginTop: 10 }}>
                    <View />
                  </View>
                  <Text style={{ color: '#fff', textAlign: 'center', fontFamily: 'f_nxlight' }}>
                    {api.print('DoorAlarm', Value)}
                  </Text>

                </TouchableOpacity>


              </View>

              <TouchableOpacity
                onPress={() => {
                  if (this.state.call_notification_alert) {
                    this.UpdateCallFlag(this, 0)
                  } else {
                    this.UpdateCallFlag(this, 1)
                  }
                }}

                style={{ paddingBottom: 20, marginLeft: 15, borderRadius: 8, width: '40%', justifyContent: 'center', alignItems: 'center' }}>
                <Icon as={Ionicons} name={'call'} size={12} style={{ color: this.state.call_notification_alert ? '#fff' : 'gray' }}></Icon>

                <View style={{ backgroundColor: '#fff', width: '100%', height: 1, marginTop: 10 }}>
                  <View />
                </View>
                <Text style={{ color: '#fff', textAlign: 'center', fontFamily: 'f_nxlight' }}>
                  Emergency Call Notification
                  </Text>

              </TouchableOpacity>


              <View >
                <View style={{ backgroundColor: '#fff', height: 2, flex: 1 }}></View>
                <Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 16, marginLeft: 10, paddingRight: Value ? 10 : 0 }}>{api.print('SetMaintenanceAlert', Value)}</Text>
                <View style={{ backgroundColor: '#fff', height: 2, flex: 1 }}></View>
              </View>


              <Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 16, marginLeft: 10, paddingRight: Value ? 10 : 0 }}> {api.print('Maintenance', Value)} </Text>
              <View style={{ flexDirection: 'row', width: '100%' }}>

                <View style={{ flexDirection: 'row', width: '72%', padding: 5 }} >

                  {/* <Input style={{
                    marginLeft: 10, color: '#fff', fontFamily: 'f_nxlight',
                    }}
                    placeholder='kilometer' keyboardType='numeric'
                    value={parseFloat(maintenanceInterval).toFixed(0)}
                    onChangeText={value => {
                      value = value == '' ? "0" : value

                      if (this.state.fields.attributes != null) {
                        this.state.fields.attributes['maintenance.interval'] = (parseInt(value) * 1000)
                        this.state.fields.attributes['maintenance.start'] = (1000)
                        t = this.state.fields
                        this.setState({ fields: t })
                      }
                    }}
                  />
                  <Text style={{ color: '#fff', marginTop: 15, fontFamily: 'f_nxlight' }}>KM</Text> */}
                  <Box bg="white" rounded="md" px={3} flex={1} ml={1}>
                    <HStack alignItems="center">
                      <Input
                        variant="unstyled"
                        flex={1}
                        style={{ fontFamily: 'f_nxlight' }}
                        placeholder='kilometer'
                        value={parseFloat(maintenanceInterval).toFixed(0)}
                        keyboardType='numeric'
                        onChangeText={value => {
                          value = value == '' ? "0" : value

                          if (this.state.fields.attributes != null) {
                            this.state.fields.attributes['maintenance.interval'] = (parseInt(value) * 1000)
                            this.state.fields.attributes['maintenance.start'] = (1000)
                            t = this.state.fields
                            this.setState({ fields: t })
                          }
                        }}
                      />
                      <Text style={{ color: '#000', fontFamily: 'f_nxlight', marginRight: 10 }}>KM</Text>
                    </HStack>
                  </Box>
                </View>

                <Box w="28%" justifyContent="center" alignItems="center">
                  <Button
                    onPress={() => {
                      Keyboard.dismiss()
                      this.updateDeviceData(this, this.state.deviceId)
                    }}
                    h={10}
                    bg="#f1c40f"
                    rounded="md"
                    mr={2}
                    alignSelf="flex-end"
                  >
                    <Text style={{ color: '#000', fontFamily: 'f_nxbold' }}>{api.print('SET', Value)}</Text>
                  </Button>
                </Box>
              </View>


              <Box mt={5} h={0.5} bg="white" w="100%" />
              <Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 16, marginLeft: 10, paddingRight: Value ? 10 : 0 }}>{api.print('ChangePassword', Value)}</Text>
              <Box h={0.5} bg="white" w="100%" />

              <VStack space={4} mt={3} width="95%" alignSelf="center">
                <Box bg="white" rounded="md" px={3}>
                  <HStack alignItems="center">
                    <Icon as={Ionicons} name='key' size={5} />
                    <Input
                      value={this.state.oldpass}
                      variant="unstyled"
                      flex={1}
                      style={{ fontFamily: 'f_nxlight' }}
                      placeholder={api.print('OldPassword', Value)}
                      secureTextEntry={true}
                      onChangeText={oldpass => this.setState({ oldpass })}
                    />
                  </HStack>
                </Box>

                <Box bg="white" rounded="md" px={3}>
                  <HStack alignItems="center">
                    <Icon as={Ionicons} name='key' size={5} />
                    <Input
                      value={this.state.password}
                      variant="unstyled"
                      flex={1}
                      style={{ fontFamily: 'f_nxlight' }}
                      placeholder={api.print('NewPassword', Value)}
                      secureTextEntry={true}
                      onChangeText={password => this.setState({ password })}
                    />
                  </HStack>
                </Box>

                <Box bg="white" rounded="md" px={3}>
                  <HStack alignItems="center">
                    <Icon as={Ionicons} name='key' size={5} />
                    <Input
                      value={this.state.confirmpass}
                      variant="unstyled"
                      flex={1}
                      style={{ fontFamily: 'f_nxlight' }}
                      placeholder={api.print('ConfirmPassword', Value)}
                      secureTextEntry={true}
                      onChangeText={confirmpass => this.setState({ confirmpass })}
                    />
                  </HStack>
                </Box>

                <Button
                  onPress={() => { this.updatePassword(this, Value) }}
                  bg="#ffbe2f"
                  rounded="md"
                  mt={4}
                  mb={10}
                >
                  <Text style={{ color: '#000', fontFamily: 'f_nxlight' }}>{api.print('ChangePassword', Value)}</Text>
                </Button>
              </VStack>













            </ScrollView>
          </Box>

        </KeyboardAvoidingView>
      </View>
    );
  }

  displayDialogList(ref, list) {
    return list.map((item, i) => {
      var clrname = item.status ? 'gray' : 'green';
      return <View>
        <View style={{ flexDirection: 'row', marginTop: 10, alignItems: 'center' }}>
          <Icon as={FontAwesome} name={'check-circle'} style={{ color: clrname }}></Icon>
          <Text style={{ marginLeft: 20, fontSize: 18, fontFamily: 'f_nxlight', color: '#333' }}>{item.title}</Text>
        </View>
      </View>
    })
  }

  updatePassword(ref, Value) {

    Keyboard.dismiss()

    let { oldpass, password, confirmpass, userId, usrpassword } = ref.state;
    if (oldpass.length == 0) {
      Toast.show({ title: Value ? 'اپنا پرانا پاس ورڈ درج کریں' : 'Enter Your Old Password', duration: 2000 })
    } else if (password.length == 0) {
      Toast.show({ title: api.print('EnterNewPassword', Value), duration: 2000 })
    } else if (confirmpass.length == 0) {
      Toast.show({ title: api.print('EnterConfirmPassword', Value), duration: 2000 })
    } else if (password != confirmpass) {
      Toast.show({ title: api.print('PasswordNotMatched', Value), duration: 2000 })
    } else {
      // if(usrpassword != oldpass){
      // Toast.show({ text: 'Old Password Not Matched', duration: 2000 })
      // }else {
      Axios.get('http://ournotify.com/administration/service.php?tab=change_password&cpassword=' + oldpass + '&npassword=' + password + '&user_id=' + userId)
        .then(function (response) {
          console.log('Password: ' + JSON.stringify(response.data));
          if (response.data.status == 1) {
            Toast.show({ title: api.print('PasswordUpdated', Value), duration: 2000 })

            ref.setState({
              usrpassword: password, oldpass: '', password: '', confirmpass: ''
            })


            Toast.show({ title: 'Password changed successfully!', status: "success", duration: 3000 })

          } else {
            Toast.show({ title: response.data.msg, duration: 2000 })
          }

        })
        .catch(function (error) {
          console.log(error);
        });
      // }
    }
  } //method


  getDeviceData(ref, deviceId) {
    // deviceId = '29'
    // this.setState({ progressVisible: true })
    this.setState({ isLoading: true })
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
            console.warn("JSON Parse Error in SettingNew.js", e, http.response);
            return;
        }
        // ref.setState({ progressVisible: false })
        // ref.setState({})
        speedLimit = 0
        if (ojson.result.attributes.speedLimit != null) {
          speedLimit = ojson.result.attributes.speedLimit
        }
        ref.setState({ fields: ojson.result, isLoading: false })

      }

    }
    http.send(myParams);

  }

  UpdateCallFlag(ref, status) {
    id = this.state.vehicleId

    this.setState({ isLoading: true })
    url = 'http://ournotify.com/administration/service.php?tab=update_call&vehicle_id=' + id + '&status=' + status
    console.log('UpdateCall ==> ' + url);

    Axios.get(url, {
      headers: {
        'User-Agent': 'Ournotify-App'
      },
      timeout: 10000
    }).then((response) => {
      ref.setState({ isLoading: false })

      ref.getFlags(ref, id)


      Toast.show({ title: api.print('SettingsUpdated', this.state.lang), duration: 2000, status: 'success' })

    })

  }


  updateFlags(ref, key, value) {
    id = this.state.vehicleId
    this.setState({ isLoading: true })
    //    url = 'http://ournotify.com/administration/service.php?tab=update_vehicle&vehicle_id=' + id + '&speed_alert=' + this.state.speed + '&ignition_alert=' + this.state.ignition + '&geofence_alert=' + this.state.geofence + '&maintenance_alert=' + this.state.maintenancealert
    url = 'http://ournotify.com/administration/service.php?tab=update_vehicle&vehicle_id=' + id + '&' + key + '=' + value
    console.log(url);

    Axios.get(url, {
      headers: {
        'User-Agent': 'Ournotify-App'
      },
      timeout: 10000
    }).then((response) => {
      ref.setState({ isLoading: false })

      Toast.show({ title: api.print('SettingsUpdated', this.state.lang), duration: 2000, status: 'success' })
    })

  }
  getFlags(ref, id) {
    this.setState({ isLoading: true })
    url = 'http://ournotify.com/administration/service.php?tab=alert_settings&vehicle_id=' + id
    // alert(url)
    Axios.get(url, {
      headers: {
        'User-Agent': 'Ournotify-App'
      },
      timeout: 10000
    }).then((response) => {
      if (response.data.status == '0') {
        data = response.data.data
        data = data.length > 0 ? data[0] : null;
        //  alert(JSON.stringify(response.data.data))
        ref.setState({
          isLoading: false,


          ignition_alert: data.ignition_alert == '1' ? true : false,
          ignition_alert_sms: data.ignition_alert_sms == '1' ? true : false,

          speed_alert: data.speed_alert == '1' ? true : false,
          speed_alert_sms: data.speed_alert_sms == '1' ? true : false,

          movement_alert: data.movement_alert == '1' ? true : false,
          movement_alert_sms: data.movement_alert_sms == '1' ? true : false,

          door_alert: data.door_alert == '1' ? true : false,
          door_alert_sms: data.door_alert_sms == '1' ? true : false,

          geofence_alert: data.geofence_alert == '1' ? true : false,
          geofence_alert_sms: data.geofence_alert_sms == '1' ? true : false,

          maintenance_alert: data.maintenance_alert == '1' ? true : false,
          maintenance_alert_sms: data.maintenance_alert_sms == '1' ? true : false,

          call_notification_alert: data.call_alerts == '1' ? true : false,
          sms_alert_avaiablity: data.sms_alerts == '1' ? true : false,

          ignition_purchased: data.ignition_purchased == '1' ? true : false,
          speed_purchased: data.speed_purchased == '1' ? true : false,
          movement_purchased: data.movement_purchased == '1' ? true : false,
          geofence_purchased: data.geofence_purchased == '1' ? true : false,
          maintenance_purchased: data.maintenance_purchased == '1' ? true : false,
          door_purchased: data.door_purchased == '1' ? true : false,




        })
      }
    })

  }

  updateDeviceData(ref, deviceId) {
    // deviceId = '29'
    // this.setState({progressVisible:true})
    this.setState({ isLoading: true })
    fields = this.state.fields;
    var f = { id: deviceId, attributes: fields.attributes, name: fields.name, uniqueId: fields.uniqueid, category: fields.category }

    var myParams = 'tab=traccar&url=ournotify.com:8082/api/devices/' + deviceId + "&fields=" + JSON.stringify(f);
    console.log(myParams);
    // if(true) return
    var http = new XMLHttpRequest();
    var url = 'http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
    http.open('POST', url, true);
    http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
    http.onreadystatechange = function () {//Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {

        console.log(http.response);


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
            console.warn("JSON Parse Error in SettingNew.js", e, http.response);
            return;
        }
        // ref.setState({progressVisible:false})
        ref.setState({ isLoading: false })
        // alert('Maintenance Alert Set Successfully!')
        Toast.show({ title: 'Maintenance Alert Set Successfully!', status: "success", duration: 3000 })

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


