/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow
 */

import React, { Component } from 'react';
import { Platform, StyleSheet, Text, View, Image, AsyncStorage, Dimensions, TextInput } from 'react-native';
import { Item, Icon, Input, Content, Button, Container, List, ListItem, Header, Title, Body, Left, Right } from 'native-base';
import MapView, { Marker, Polygon } from 'react-native-maps';
import AutoHeightImage from 'react-native-auto-height-image';
import { Dialog } from 'react-native-simple-dialogs';
const width = Dimensions.get('window').width



export default class VehicleSelect extends Component {
  // #1055A9
  static navigationOptions = {
    header: null,

  };


  constructor() {
    super();
    this.state = {
      pointOfInt: [],
      dialogVisible: false,
      geofencename: '',
      userId: ''
    }
  }
  componentDidMount() {
    AsyncStorage.getItem("userdata").
      then((val) => {
        json = JSON.parse(val)
        this.setState({ userId: json.tid })


      })
  }
  componentWillMount() {
    const { navigation } = this.props;
    const json = navigation.getParam('item', '{}');
    geofence = JSON.parse(json)
    latlng = []
    geofence.coords.map((ll) => {
      latlng.push({ latitude: parseFloat(ll.lat), longitude: parseFloat(ll.lng) })
    })

    this.setState({ pointOfInt: latlng })

  }
  render() {
    this.fit(this)
    return (

      <Container>




        <View style={{ flex: 1 }}>
          <MapView
           ref='map'
            style={{ flex: 1 }}
            region={{
              latitude: 25.375172,
              longitude: 68.348776,
              latitudeDelta: 0.0922,
              longitudeDelta: 0.0421,
            }}

          >

            <Polygon
            strokeWidth={2}
            strokeColor={'#1055A9'}
              coordinates={this.state.pointOfInt}
            />

           

          </MapView>

        </View>


      </Container>
    );
  }



  latlngToParams(latlng) {
    console.log(JSON.stringify(latlng));
    paramStr = ""
    latlng.map((latlng) => {
      console.log("====>  " + latlng);
      if (paramStr != '') paramStr += ", "
      paramStr += latlng.latitude + " " + latlng.longitude

    })
    // console.log(paramStr);
    var data = { id: -1, name: this.state.geofencename, description: '', 'area': "POLYGON((" + paramStr + "))", calendarId: '0' }

    return JSON.stringify(data);



  }
  fit(ref) {
    setTimeout(function () {
      //Put All Your Code Here, Which You Want To Execute After Some Delay Time.
      if (ref.refs.map != null) {
        ref.refs.map.fitToElements(true);
      }
    }, 200);


  }

}

