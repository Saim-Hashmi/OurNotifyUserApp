import React from 'react';
import {  StyleSheet, Text, View, Image, Dimensions, StatusBar, TouchableOpacity } from 'react-native';
import AutoHeightImage from 'react-native-auto-height-image';
import { Icon, Input, ScrollView, Button, Box, List, Spinner, Toast, HStack, VStack, Center, Heading } from 'native-base';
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

  UNSAFE_componentWillMount() {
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
      <Box flex={1} pt={5}>
        <Box flex={1} bg="#052a7a">
          <StatusBar
            backgroundColor="#F27368"
            barStyle="light-content"
          />


          <Image style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }} source={require('../imgs/blue_grad.png')}></Image>


          <Box alignItems="center" mb={5}>
            <AutoHeightImage
              width={width - 200}
              style={{ resizeMode: 'contain', marginTop: 35, }} source={require('../imgs/ournotify_ovl.png')}></AutoHeightImage>

          </Box>




          <ScrollView flex={1}>
            {this.displayAccList(this.state.accList)}
          </ScrollView>
          <Button variant="unstyled" onPress={() => {

            this.props.navigation.goBack()

          }} style={{ position: 'absolute', top: 35,left:0 }}>
            <Icon as={Icon} name='arrow-back' color="white" />
          </Button>
        </Box>

      </Box>
    );
  }

  displayAccList(accList) {
    return accList.map((item, i) => {
      return <TouchableOpacity onPress={() => {

        this.props.navigation.navigate('TransactionScreen', { item: item })

      }} key={i} style={{ width: '100%', flexDirection: 'row', }}>
        <HStack space={3} px={3} alignItems="center" w="100%">
          <Box w="30%" mt={1}>
            <Image source={{ uri: 'http://ournotify.com/' + item.image }}
              style={{ resizeMode: 'stretch', height: 100, width: 100 }}
            />
          </Box>
          <Box w="60%" justifyContent="center">
            <Text style={{ fontFamily: 'f_bold', color: '#fff', fontSize: 18 }}>{item.name}</Text>
            <Text style={{ fontFamily: 'f_light', color: '#fff', fontSize: 15 }}>{item.details.replace("<br/>", " ")}</Text>
          </Box>
          <Icon as={Icon} name='arrow-dropright' color="white" size={5} />
        </HStack>

      </TouchableOpacity>
    })
  }


}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
});
