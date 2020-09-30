/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow
 */

import React, { Component } from 'react';
import { AsyncStorage, Platform, StyleSheet, Text, View, Image, StatusBar, Dimensions, TouchableOpacity } from 'react-native';
import { Item, Icon, Input, Content, Button, Container, List, ListItem, Header, Title, Body, Left, Right, Fab, Spinner } from 'native-base';
import DateTimePicker from "react-native-modal-datetime-picker";
const width = Dimensions.get('window').width
import moment from 'moment'
import api from '../utils/api'

import AutoHeightImage from 'react-native-auto-height-image';

export default class Notifications extends Component {
  // #1055A9
  static navigationOptions = {

    header: null,

  };


  constructor() {
    super();
    this.state = {
      date_dial: false,
      movement_on: false,
      userId: '1',
      notif: []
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



    AsyncStorage.getItem("userdata").
      then((val) => {
        json = JSON.parse(val)
        this.setState({ userId: json.id })
        // this.getTickets(this, json.id)
        date = moment().format('YYYY-MM-DD')
        this.getNotifictions(this, json.id, date)
      })

  }
  render() {
    let Value = this.state.lang
    return (

      <Container  >

        <DateTimePicker
          isVisible={this.state.date_dial}
          onConfirm={(date) => {
            // this.setState({ startDate: })
            date = moment(date).format('YYYY-MM-DD');
            this.getNotifictions(this, this.state.userId, date)
            this.setState({ date_dial: false })
          }}
          mode='date'
          onCancel={() => {
            this.setState({ date_dial: false })
          }}
        />
        <View style={{ alignItems: 'center', marginBottom: 0, backgroundColor: '#063085', paddingBottom: 10 }}>
          <AutoHeightImage
            width={width - 200}
            style={{ resizeMode: 'contain', marginTop: 35, }} source={require('../imgs/ournotify_ovl.png')}></AutoHeightImage>

        </View>


        <Content style={{ backgroundColor: '#052a7a' }}>
          {this.state.progressVisible && <Spinner />}
          {this.state.no_data && <Text style={{ marginTop: 50, fontFamily: 'f_nxbold', textAlign: 'center', color: '#fff' }}> {api.print('Nodatatodisplay', Value)}</Text>}
          {!this.state.no_data && this.printItems(this.state.notif)}

        </Content>

        <Fab
          containerStyle={{}}
          style={{ backgroundColor: '#5067FF' }}
          position="bottomRight"
          onPress={() => { this.setState({ date_dial: true }) }}>
          <Icon name="calendar" />

        </Fab>
        <Button transparent onPress={() => {

          this.props.navigation.goBack();

        }} style={{ position: 'absolute', top: 35 }}>
          <Icon style={{ color: '#fff' }} name='arrow-back'> </Icon>

        </Button>
      </Container>
    );
  }
  getNotifictions(ref, user_id, date) {

    this.setState({ progressVisible: true })

    var myParams = 'date=' + date + '&tab=get_device_notifications&user_id=' + user_id;
    // alert(myParams)
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url = 'http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
    http.open('POST', url, true);
    http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
    http.onreadystatechange = function () {//Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {

        console.log(http.response);

        ojson = JSON.parse(http.response)


        if (ojson.status == 0) {
          notif = ojson.data;
          ref.setState({ notif: notif, progressVisible: false, no_data: false })
        } else {
          ref.setState({ no_data: true, progressVisible: false })
        }



        // if(ojson.status==0){

        // }            
      }

    }
    http.send(myParams);

  }
  printItems(list, ref) {
    return list.map((item, i) => {
      return (
        <View key={i} >
          <View flexDirection='row' style={{ alignItems: 'center', padding: 4, flex: 1 }}>
            <Image source={require('../imgs/1.png')} style={{ marginLeft: 10, width: 35, height: 35 }} ></Image>
            <View style={{ marginLeft: 10, flex: 1 }}>

              <Text style={{ fontSize: 15, color: '#fff', fontFamily: 'f_nxlight' }}>{item.title}</Text>
              <View flexDirection='row'>
                <Text style={{ color: '#ccc', fontFamily: 'f_nxbold' }}>Date: </Text>
                <Text style={{ color: '#ccc', fontFamily: 'f_nxlight' }}> {moment(moment(item.tracking_time, 'YYYY-MM-DD HH:mm:ss').toDate()).format('DD-MMM-YYYY ')} </Text>
                <Text style={{ color: '#ccc', fontFamily: 'f_nxbold' }}> Time: </Text>
                <Text style={{ color: '#ccc', fontFamily: 'f_nxlight' }}>{moment(moment(item.tracking_time, 'YYYY-MM-DD HH:mm:ss').toDate()).format('hh:mm a')}</Text>

              </View>
            </View>
          </View>

          <View style={{ backgroundColor: '#fff', height: 1, marginLeft: 10, marginRight: 10 }}>
            <View />
          </View>
        </View>)


    })
  }
}

