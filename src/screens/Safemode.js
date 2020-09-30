
import React, { Component } from 'react';
import { AsyncStorage, Platform, Linking, Text, View, Image, ScrollView, Dimensions, TouchableOpacity,NetInfo } from 'react-native';
import { Item, Icon, Input, Content, Button, Container, List, ListItem, Header, Title, Body, Left, Right, Switch, Spinner } from 'native-base';

const width = Dimensions.get('window').width
import AutoHeightImage from 'react-native-auto-height-image';
import { TextInput } from 'react-native-gesture-handler';
import Axios from 'axios'
import * as Font from 'expo-font';
import api from '../utils/api'
export default class VehicleSelect extends Component {
  // #1055A9
  static navigationOptions = {

    header: null,

  };
  componentWillMount() {
    AsyncStorage.getItem("language").then((val) => {
      if (val != null) {
        var parse = JSON.parse(val)
        this.setState({
          lang: parse
        })
      }
    })


    NetInfo.addEventListener('connectionChange', this.handleFirstConnectivityChange);

    NetInfo.getConnectionInfo().then((connectionInfo) => {
      // if(connectionInfo.type=='none'){
      //   this.setState({noconnection:true})
      //  }else{
      //   this.setState({noconnection:false})
      //  }
      console.log(
        'Initial, type: ' +
          connectionInfo.type +
          ', effectiveType: ' +
          connectionInfo.effectiveType,
      );
    });
    AsyncStorage.getItem("isstoped").
      then((value) => {
        if (value == '1') {
          this.setState({ isstoped: true })
        } else {
          this.setState({ isstoped: false })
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

    AsyncStorage.getItem("selected_device").then((d) => {

      device = JSON.parse(d)

      AsyncStorage.getItem("all_device").then((ds) => {

        devices = JSON.parse(ds)

        this.setState({ device: device, devices: devices })

        // alert(JSON.stringify(devices))


      })
      

      // this.data(this,json.device_id)


    })

  }


  handleFirstConnectivityChange = (connectionInfo) => {
    if(connectionInfo.type=='none'){
    
    }else{
    this.props.navigation.replace('HomeScreenRouter')
    }

   console.log(
     'First change, type: ' +
       connectionInfo.type +
       ', effectiveType: ' +
       connectionInfo.effectiveType,
   );
   
 }
  constructor() {
    super();
    this.state = {
      isstarted: false, fields: null,
      ignition: false, geofence: false, speed: false, maintenancealert: false, movement_alert: false,
      devices: [], device: {}, isstoped: false,
      lang:null
    
    }
  }

  // // componentWillMount(){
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
    return (

      <Container  >
        <Image style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }} source={require('../imgs/blue_grad.png')}></Image>

        <View style={{ alignItems: 'center', marginBottom: 20 }}>
          <AutoHeightImage
            width={width - 200}
            style={{ resizeMode: 'center', marginTop: 35, }} source={require('../imgs/ournotify_ovl.png')}></AutoHeightImage>

        </View>
     
        {this.state.isLoading && <View style={{ position: 'absolute', right: 10, top: 20 }}>
          <Spinner color='white' />

        </View>}
        <Content style={{ backgroundColor: '#181818' }}>

          <View style={{ justifyContent: 'center', alignItems: 'center', padding: 30 }}>
            <Image source={require('../imgs/no_connection.png')}
              style={{ tintColor: '#ccc', width: 100, height: 100, resizeMode: 'contain' }}></Image>
            <Text style={{ color: '#ccc', fontFamily: 'f_nxbold', fontSize: 18, marginTop: 10 }}>
            {api.print('Internetconn', Value)}
    </Text>
            <Text style={{ color: '#ccc', fontFamily: 'f_nxbold', fontSize: 15, marginTop: 10, textAlign: 'center' }}>
            {api.print('Looks', Value)}.{'\n'}{api.print('Looks1', Value)}
    </Text>
            <View
              style={{ backgroundColor: '#fff', height: 1, width: '100%', marginTop: 20 }}
            />
          </View>
          <Text style={{ color: '#ccc', fontFamily: 'f_nxbold', fontSize: 15,marginLeft:20,marginBottom:10}}>{api.print('SelectDevice', Value)} </Text>
          <ScrollView style={{ paddingLeft: 10, paddingRight: 10 }} horizontal={true}>
            {this.displayDevice(this, this.state.devices)}
          </ScrollView>
          <View
              style={{ backgroundColor: '#fff', height: 1.5, width: '85%', marginTop: 20,alignSelf:'center' }}
            />

          <View flexDirection='row'>

            <TouchableOpacity onPress={() => {
              action = this.state.isstoped ? "1" : "0";
              this.openSmsUrl(this.state.device.sim_no, action == "0" ? '222#' : '333#')
              if (action == "1") {
                AsyncStorage.setItem("isstoped", "0")
                this.setState({ isstoped: false })

              } else if (action == "0") {
                AsyncStorage.setItem("isstoped", "1")
                this.setState({ isstoped: true })
              }

            }} style={{ padding: 20, borderRadius: 8, width: '50%', justifyContent: 'center', alignItems: 'center' }}>
              <Image source={require('../imgs/8.png')} style={{ width: 70, height: 70, resizeMode: 'contain', tintColor: this.state.isstoped ? '#515151' : '#fff' }} />
              <View style={{ backgroundColor: '#fff', width: '100%', height: 1, marginTop: 10 }}>
                <View />
              </View>
              <Text style={{ color: '#fff', textAlign: 'center', fontFamily: 'f_nxlight', marginTop: 5 }}>
               TURN {'\n'}ENGINE {this.state.isstoped?'ON':'OFF'}
</Text>

            </TouchableOpacity>
            <TouchableOpacity
              onPress={this._handleCall}

              style={{ padding: 20, borderRadius: 8, width: '50%', justifyContent: 'center', alignItems: 'center' }}>
              <Image source={require('../imgs/ico_phone.png')} style={{ width: 70, height: 70, resizeMode: 'contain', tintColor: '#fff' }} />
              <View style={{ backgroundColor: '#fff', width: '100%', height: 1, marginTop: 10 }}>
                <View />
              </View>
              <Text style={{ color: '#fff', textAlign: 'center', fontFamily: 'f_nxlight',marginTop:5 }}>
               CALL TO{'\n'}DEVICE
</Text>

            </TouchableOpacity>

            <View style={{ padding: 20, borderRadius: 8, width: '33%', justifyContent: 'center', alignItems: 'center' }}>

            </View>

          </View>


        </Content>


      </Container>
    );
  }

  _handleCall = () => {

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
  }

  displayDevice(ref, list) {
    device = this.state.device;
    return list.map((item, index) => {
      return <View key={index} style={{ justifyContent: 'center', alignItems: 'center', borderRadius: 7, backgroundColor: '#fff', paddingLeft: 20, paddingRight: 20, paddingTop: 10, paddingBottom: 10, borderRadius: 6,marginLeft:5,marginRight:5 }}>
        <TouchableOpacity onPress={() => {
          this.setState({ device: item })
        }}>


          <Text style={{ fontFamily: 'f_nxbold', fontSize: 16, color: device.id == item.id ? '#000' : '#bdc3c7' }}>{item.name}</Text>
          <Text style={{ fontFamily: 'f_nxlight', fontSize: 14, color: device.id == item.id ? '#000' : '#bdc3c7' }}>{item.model_name}</Text>
        </TouchableOpacity>
      </View>

    })
  }

  openUrl(url) {
    return Linking.openURL(url);
  }
  openSmsUrl(phone, body) {
    return this.openUrl(`sms:${phone}${this.getSMSDivider()}body=${body}`);
  }
  getSMSDivider() {
    return Platform.OS === "ios" ? "&" : "?";
  }

}


