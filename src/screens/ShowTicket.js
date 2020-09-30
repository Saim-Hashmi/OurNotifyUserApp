import React, { Component } from 'react';
import { AsyncStorage, Platform, StyleSheet, Text, View, Image, StatusBar, Dimensions, TouchableOpacity, ScrollView, RefreshControl } from 'react-native';
import { Item, Icon, Input, Content, Button, Container, List, ListItem, Header, Title, Body, Left, Right, Textarea, Form, H3, Fab, Spinner } from 'native-base';
import api from '../utils/api';
const width = Dimensions.get('window').width
import AutoHeightImage from 'react-native-auto-height-image';
import moment from 'moment'
export default class VehicleSelect extends Component {
  // #1055A9
  static navigationOptions = {

    header: null,

  };



  constructor() {
    super();
    this.state = {

      dialogVisible: false,
      progressVisible: false,
      tickets: [],
      userId: '',
      refreshing: false,
      index: 0,
      lang: null
    }
  }
  _onRefresh = () => {
    this.setState({ refreshing: true });
    AsyncStorage.getItem("userdata").
      then((val) => {
        json = JSON.parse(val)
        this.setState({ userId: json.id })
        this.getTickets(this, json.id)

      })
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
    AsyncStorage.getItem("userdata").
      then((val) => {
        json = JSON.parse(val)
        this.setState({ userId: json.id })
        this.getTickets(this, json.id)

      })

  }
  render() {
    let Value = this.state.lang
    return (

      <Container style={{ backgroundColor: '#052a7a' }} >
        <View style={{ alignItems: 'center', marginBottom: 20, backgroundColor: '#063085', paddingBottom: 10 }}>
          <AutoHeightImage
            width={width - 200}
            style={{ resizeMode: 'contain', marginTop: 35, }} source={require('../imgs/ournotify_ovl.png')}></AutoHeightImage>

        </View>

        {this.state.index == 0 ?
          <View>
            <Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 22, marginLeft: 10, color: '#f8981d', paddingRight: Value ? 10 : 0 }}> {api.print('ContactUs', Value)}</Text>
            <View style={{ backgroundColor: '#fff', width: '45%', height: 2, marginTop: 10, marginLeft: 10, alignSelf: Value ? 'flex-end' : 'flex-start' }} />

            <Text style={{ color: '#f8981d', fontFamily: 'f_nxbold', fontSize: 16, marginLeft: 10, marginTop: 20, paddingRight: Value ? 10 : 0 }}>{api.print('RegionalOfficeHyderabad', Value)}</Text>
            <Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 15, marginLeft: 10, marginTop: 2, paddingRight: Value ? 10 : 0 }}>Hyderabad: Office: 03, First floor Salman Towers, Opposite Royal Taj Hotel, Autobahn Road Hyderabad. </Text>

            <Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 15, marginLeft: 10, marginTop: 10, paddingRight: Value ? 10 : 0 }}>Office: 022-6112359, 022-3821369{'\n'}Cell: 0333-2636936 - 0336-3885425
</Text>

            <Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 15, marginLeft: 10, marginTop: 10, color: '#f8981d', paddingRight: Value ? 10 : 0 }}>{api.print('ContactUsof', Value)}</Text>

            <Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 15, marginLeft: 10, marginTop: 2, paddingRight: Value ? 10 : 0 }}>
A-17, Row-2, Block-B, N.C.E.C.H,
Society Block 10-A, Opp Aladin Park,
Gulshan-e-Iqbal, Karachi.</Text>
<Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 15, marginLeft: 10, marginTop: 10, paddingRight: Value ? 10 : 0 }}>Phone: 021-34971278
</Text>
<Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 15, marginLeft: 10, marginTop: 10, paddingRight: Value ? 10 : 0 }}>Cell: 0333-2636936, 0309-3336000
</Text>
            <Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 15, marginLeft: 10, marginTop: 10, color: '#f8981d', paddingRight: Value ? 10 : 0 }}>{api.print('HelpLine', Value)}</Text>

            <Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 15, marginLeft: 10, marginTop: 2, paddingRight: Value ? 10 : 0 }}>022-6112359{'\n'}022-3821369{'\n'}0333-2636936</Text>
            <Text style={{ color: '#f8981d', fontFamily: 'f_nxbold', fontSize: 15, marginLeft: 10, marginTop: 10, paddingRight: Value ? 10 : 0 }}>Email</Text>
            <Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 15, marginLeft: 10, marginTop: 0, paddingRight: Value ? 10 : 0 }}>contact@ournotify.com{'\n'}support@ournotify.com{'\n'}sales@ournotify.com</Text>

          </View>
          :


          <ScrollView
            refreshControl={
              <RefreshControl
                refreshing={this.state.refreshing}
                onRefresh={this._onRefresh}
              />
            }

          >
            <Text style={{ textAlign: 'center', color: '#fff', fontFamily: 'f_nxbold', fontSize: 18 }}> {api.print('MyTickets', Value)}</Text>
            {this.state.progressVisible && <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <Spinner />
            </View>}
            {this.displayPackages(this, this.state.tickets, Value)}
          </ScrollView>

        }
        <Fab
          direction="up"
          containerStyle={{}}
          style={{ backgroundColor: '#5067FF' }}
          position="bottomRight"
          onPress={() => {
            if (this.state.index == 0) {
              this.setState({ index: 1 })
            } else {
              this.props.navigation.navigate('Addticket')
            }
          }}>
          {this.state.index == 0 ?
            <Text style={{ fontSize: 10 }}>{api.print('ViewTicket', Value)}</Text>
            :
            <Icon name="add" />
          }


        </Fab>
        <Button transparent onPress={() => {

          this.props.navigation.goBack();

        }} style={{ position: 'absolute', top: 35, left: 5 }}>
          <Icon style={{ color: '#fff' }} name='arrow-back'> </Icon>

        </Button>
      </Container>
    );
  }

  getTickets(ref, user_id) {


    this.setState({ progressVisible: true })
    var myParams = 'tab=showtickets&user_id=' + user_id
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url = 'http://ournotify.com/app_service/final_service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
    http.open('POST', url, true);
    http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
    http.onreadystatechange = function () {//Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {
        console.log(http.response);
        // alert(http.response);

        // this.setState({refreshing: true});
        // ref.setState({progressVisible:false})
        ojson = JSON.parse(http.response)
        if (ojson.status == '0') {
          ref.setState({ progressVisible: false, tickets: ojson.data, refreshing: false })

        }
      }

    }
    http.send(myParams);

  }

  displayPackages(ref, list, Value) {


    return list.map((item, index) => {
      status = null
      if (item.status == '0') {
        status = <Text style={{ color: '#e67e22', fontFamily: 'f_nxlight', fontSize: 12, }}>{api.print('Pending', Value)}</Text>
      } if (item.status == '1') {
        status = <Text style={{ color: '#3498db', fontFamily: 'f_nxlight', fontSize: 12, }}>{api.print('Processing', Value)}</Text>
      } if (item.status == '2') {
        status = <Text style={{ color: '#2ecc71', fontFamily: 'f_nxlight', fontSize: 12, }}>{api.print('Resolved', Value)}</Text>
      }

      return <View key={index} >
        <View style={{ padding: 10 }}>

          <Text style={{ color: '#fff', fontSize: 20, fontFamily: 'f_nxlight', textAlign: Value ? 'right' : 'left' }}>{item.subject}</Text>

          <Text style={{ color: '#fff', fontFamily: 'f_nxlight' }}>{api.print('Details', Value)}: {item.details} </Text>
          <Text style={{ color: '#fff', fontFamily: 'f_nxlight', textAlign: Value ? 'right' : 'left' }}>
            {moment(moment(item.dated, 'YYYY-MM-DD HH:mm:ss').toDate()).format('DD-MMM-YYYY hh:mm a')}
          </Text>

          {Value ?
            <View style={{ position: 'absolute', left: 15, top: 10 }}>
              {status}
            </View>
            :
            <View style={{ position: 'absolute', right: 15, top: 10 }}>
              {status}
            </View>

          }

        </View>

        <Item style={{ borderBottomColor: '#ccc', marginLeft: 10, marginRight: 10 }} />
      </View>

    })
  }
}
