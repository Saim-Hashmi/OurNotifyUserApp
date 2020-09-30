import React from 'react';
import { AsyncStorage, StyleSheet, Text, View, Image, Dimensions, StatusBar, TouchableOpacity } from 'react-native';
import AutoHeightImage from 'react-native-auto-height-image';
import { Item, Input, Content, Container, Form, Button, Icon, Spinner, Root, Toast } from 'native-base';
import { ProgressDialog } from 'react-native-simple-dialogs';
import Constants from 'expo-constants';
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

import Axios from 'axios';

const width = Dimensions.get('window').width


export default class AccountScreen extends React.Component {
  constructor() {
    super()
    this.state = {
      accList: []
    }
  }

  componentWillMount() {
    this.getAccountDetails(this);
  }

  getAccountDetails(ref) {
    Axios.get('http://ournotify.com/administration/service.php?tab=get_accounts')
      .then(function (response) {
        console.log(JSON.stringify(response.data));

        if (response.data.code == 0) {
          ref.setState({ accList: response.data.result })
        }

      })
      .catch(function (error) {
        console.log(error);
      });

  }

  componentDidMount() {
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
  render() {

    if (!this.state.fontLoaded) return <View />
    return (
      <Root style={{ paddingTop: 20 }}>
        <Container style={styles.container}>
          <StatusBar
            backgroundColor="#F27368"
            barStyle="light-content"
          />


          <Image style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }} source={require('../imgs/blue_grad.png')}></Image>


          <View style={{ alignItems: 'center', marginBottom: 20 }}>


            <AutoHeightImage
              width={width - 200}
              style={{ resizeMode: 'contain', marginTop: 35, }} source={require('../imgs/ournotify_ovl.png')}></AutoHeightImage>

          </View>




          <Content>
            {this.displayAccList(this.state.accList)}
          </Content>
          <Button transparent onPress={() => {

            this.props.navigation.goBack()

          }} style={{ position: 'absolute', top: 35,left:0 }}>
            <Icon style={{ color: '#fff' }} name='arrow-back'> </Icon>
          </Button>
        </Container>

      </Root>
    );
  }

  displayAccList(accList) {
    return accList.map((item, i) => {
      return <TouchableOpacity onPress={() => {

        this.props.navigation.navigate('TransactionScreen', { item: item })

      }} key={i} style={{ width: '100%', flexDirection: 'row', }}>
        <View flexDirection='row' style={{ paddingLeft: 10 }}>
          <View style={{ width: '30%', marginTop: 5 }}>
            <Image source={{ uri: 'http://ournotify.com/' + item.image }}
              style={{ resizeMode: 'stretch', height: 100, width: 100 }}
            />
          </View>
          <View style={{ width: '70%', justifyContent: 'center' }}>
            <Text style={{ fontFamily: 'f_bold', color: '#fff', fontSize: 18 }}>{item.name}</Text>
            <Text style={{ fontFamily: 'f_light', color: '#fff', fontSize: 15 }}>{item.details.replace("<br/>", " ")}</Text>
            {/* <Text style={{fontFamily: 'f_light', color: '#fff', fontSize: 15}}>{item.accname}</Text>
                    <Text style={{fontFamily: 'f_light', color: '#fff', fontSize: 15}}>{item.accno}</Text> */}
          </View>
          <Icon name='arrow-dropright'
            style={{ position: 'absolute', right: 13, top: "30%", bottom: 0, color: '#fff' }}
          />
        </View>

      </TouchableOpacity>
    })
  }


}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
});
