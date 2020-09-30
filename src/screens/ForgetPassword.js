import React from 'react';
import { AsyncStorage, StyleSheet, Text, View, Image, Dimensions, TextInput } from 'react-native';
import AutoHeightImage from 'react-native-auto-height-image';
import { Item, Input, Content, Container, Form, Button, Icon } from 'native-base';
import { ProgressDialog } from 'react-native-simple-dialogs';
import * as Font from 'expo-font';
import Axios from 'axios';
import api from '../utils/api';


const width = Dimensions.get('window').width


export default class Login extends React.Component {
  constructor() {
    super()
    this.state = {
      username: '',
      lang:null,

      progressVisible: false
    }
  }
  componentWillMount(){
    AsyncStorage.getItem("language").then((val) => {
      if(val != null){
        var parse = JSON.parse(val)
        this.setState({
          lang: parse
        })
      }      
    })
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
  forgetPass(ref, username,Value) {

    if (username == '') {

      alert(api.print('Phonenumberisempty', Value))
      return
    }

    this.setState({ progressVisible: true })

    Axios.get('http://ournotify.com/administration/service.php?tab=forget_password&phone='+username)
    .then((res)=>{
      // alert(JSON.stringify(res))
      json = res.data;
      ref.setState({ progressVisible: false })
      if(json.status==0){
        alert(json.msg)
        ref.props.navigation.goBack()
      }
      if(json.status==1){
        alert(json.msg)
      
      }
    });


    // var myParams = 'tab=forget_password&phone=' + ;
    // console.log(myParams);
    // var http = new XMLHttpRequest();
    // var url = 'http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
    // http.open('POST', url, true);
    // http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
    // http.onreadystatechange = function () {//Call a function when the state changes.

    //   if (http.readyState == 4 && http.status == 200) {

    //     ref.setState({ progressVisible: false })
    //     var ojson = JSON.parse(http.response)
    //     if (ojson.status == 0) {

    //       alert(ojson.msg)
    //       ref.props.navigation.goBack()

    //     }

    //   }
    //   http.send(myParams)

    // }
  }

  render() {
    let Value = this.state.lang
    return (
      <Container style={styles.container}>
        <ProgressDialog
          visible={this.state.progressVisible}
          title="Processing"
          message="Please, wait..."
        />
        <Image style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }} source={require('../imgs/blue_grad.png')}></Image>

        <AutoHeightImage
          width={width - 150}
          style={{ resizeMode: 'contain', marginTop: 50 }} source={require('../imgs/full_app_icon.png')}></AutoHeightImage>


        <Content style={{ width: '100%' }}>

          <View style={{ marginLeft: 20, marginRight: 20, marginTop: 40 }}>

            <Text style={{ paddingLeft: 10, paddingRight: 10, color: '#fff', fontFamily: 'f_nxlight', textAlign: 'center' }}>
             
              {api.print('Enteryourregistered',Value)}
</Text>
            <View style={{ borderColor: 'transparent', marginTop: 20 }}>
              <Item style={{ borderColor: 'transparent', borderRadius: 8, marginLeft: 7, marginRight: 7, backgroundColor: '#ffeecc' }}>
                <Icon name='person' style={{ marginLeft: 10 }}></Icon>
                <View style={{ borderColor: '#000', borderRadius: 8, borderWidth: 2, top: -3, left: -5, height: '100%', width: '103%', position: 'absolute' }}></View>

                <Input onChangeText={username => {

                  this.setState({ username })

                }}
                  style={{ fontFamily: 'f_nxlight' }}
                  keyboardType='phone-pad'
                  placeholder={api.print('PhoneNumber',Value)} />

              </Item>

            </View>

          </View>

          <Button transparent onPress={() => {
            this.forgetPass(this, this.state.username,Value);

          }} style={{ marginLeft: 'auto', marginRight: 'auto', marginTop: 20, borderColor: '#7a8eba', borderRadius: 7, borderWidth: 1, paddingLeft: 40, paddingRight: 40 }}>
            <Text style={{ color: '#fff', fontFamily: 'f_nxbold' }}> {api.print('SUBMITREQUEST',Value)}</Text>
          </Button>

        </Content>
        <AutoHeightImage width={width} source={require('../imgs/bottom_vector.png')}></AutoHeightImage>

        <Button transparent style={{ position: 'absolute', marginTop: 20 }}
          onPress={() => {
            this.props.navigation.goBack()
          }}
        >
          <Icon name='arrow-back' style={{ color: '#fff' }}></Icon>
        </Button>
      </Container>
    );
  }
}

const styles = StyleSheet.create({
  container: {


    alignItems: 'center',

  },
});
