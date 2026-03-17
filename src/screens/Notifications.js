/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow
 */

import React, { Component } from 'react';
import {  Text, View, Image, Dimensions } from 'react-native';
import { Icon, ScrollView, Button, Box, Fab, Spinner, VStack, HStack, Center } from 'native-base';
import Ionicons from '@expo/vector-icons/Ionicons';
import DateTimePicker from "react-native-modal-datetime-picker";
const width = Dimensions.get('window').width
import moment from 'moment'
import api from '../utils/api'
import AsyncStorage from '@react-native-async-storage/async-storage';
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

  UNSAFE_componentWillMount() {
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
        let json = JSON.parse(val)
        this.setState({ userId: json.id })
        // this.getTickets(this, json.id)
        let date = moment().format('YYYY-MM-DD')
        this.getNotifictions(this, json.id, date)
      })

  }
  render() {
    let Value = this.state.lang
    return (

      <Box safeArea flex={1} bg="#052a7a">

        <DateTimePicker
          date={new Date()}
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
        <Box alignItems="center" mb={0} bg="#063085" pb={3}>
          <AutoHeightImage
            width={width - 200}
            style={{ resizeMode: 'contain', marginTop: 35, }} source={require('../imgs/ournotify_ovl.png')}></AutoHeightImage>

        </Box>


        <ScrollView flex={1} bg="#052a7a">
          {this.state.progressVisible && <Spinner color="white" />}
          {this.state.no_data && <Text style={{ marginTop: 50, fontFamily: 'f_nxbold', textAlign: 'center', color: '#fff' }}> {api.print('Nodatatodisplay', Value)}</Text>}
          {!this.state.no_data && this.printItems(this.state.notif)}

        </ScrollView>

        <Fab
          renderInPortal={false}
          shadow={2}
          size="sm"
          icon={<Icon as={Ionicons} name="calendar" color="white" />}
          onPress={() => { this.setState({ date_dial: true }) }}
        />
        <Button variant="unstyled" onPress={() => {

          this.props.navigation.goBack();

        }} style={{ position: 'absolute', top: 35 }}>
          <Icon as={Ionicons} name='arrow-back' color="white" />

        </Button>
      </Box>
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
            console.warn("JSON Parse Error in Notifications.js", e, http.response);
            return;
        }


        if (ojson.status == 0) {
          let notif = ojson.data;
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
        <Box key={i}>
          <HStack alignItems="center" p={2} space={3}>
            <Image source={require('../imgs/1.png')} style={{ width: 35, height: 35 }} />
            <VStack flex={1}>
              <Text style={{ fontSize: 15, color: '#fff', fontFamily: 'f_nxlight' }}>{item.title}</Text>
              <HStack space={1}>
                <Text style={{ color: '#ccc', fontFamily: 'f_nxbold' }}>Date: </Text>
                <Text style={{ color: '#ccc', fontFamily: 'f_nxlight' }}> {moment(moment(item.tracking_time, 'YYYY-MM-DD HH:mm:ss').toDate()).format('DD-MMM-YYYY ')} </Text>
                <Text style={{ color: '#ccc', fontFamily: 'f_nxbold' }}> Time: </Text>
                <Text style={{ color: '#ccc', fontFamily: 'f_nxlight' }}>{moment(moment(item.tracking_time, 'YYYY-MM-DD HH:mm:ss').toDate()).format('hh:mm a')}</Text>
              </HStack>
            </VStack>
          </HStack>
          <Box bg="white" h={0.5} mx={3} mt={1} />
        </Box>
)


    })
  }
}

