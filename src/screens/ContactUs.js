import React, { Component } from 'react';
import { AsyncStorage, Platform, StyleSheet, Text, View, Image, StatusBar, Dimensions, TouchableOpacity, ActivityIndicator, KeyboardAvoidingView } from 'react-native';
import { Item, Icon, Input, Content, Button, Container, List, ListItem, Header, Toast, Title, Body, Left, Right, Textarea, Form, H3 } from 'native-base';

const width = Dimensions.get('window').width
import AutoHeightImage from 'react-native-auto-height-image';
import { Root } from "native-base";
import * as Font from 'expo-font';
import api from '../utils/api'


export default class VehicleSelect extends Component {
  // #1055A9
  static navigationOptions = {

    header: null,

  };


  constructor() {
    super();
    this.state = {

      dialogVisible: false,
      subject: '',
      problemDetail: '',
      userId: '',
      fontLoaded: false,
      name: '',
      phone: '',
      lang: null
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
    let Value = this.state.lang
    if (!this.state.fontLoaded) return <View />

    return (
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding" enabled >
        <Root>

          <Container style={{ backgroundColor: '#052a7a' }}>
            <View style={{ alignItems: 'center', marginBottom: 20, backgroundColor: '#063085', paddingBottom: 10 }}>
              <AutoHeightImage
                width={width - 200}
                style={{ resizeMode: 'contain', marginTop: 35, }} source={require('../imgs/ournotify_ovl.png')}></AutoHeightImage>
             
            </View>

            <Content>
              <View>
                <Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 22, marginLeft: 10, color: '#f8981d', paddingRight: Value ? 10 : 0 }}> {api.print('ContactUs', Value)}</Text>
                <View style={{ backgroundColor: '#fff', width: '45%', height: 2, marginTop: 10, marginLeft: 10, alignSelf: Value ? 'flex-end' : 'flex-start' }} />

                <Text style={{ color: '#f8981d', fontFamily: 'f_nxbold', fontSize: 16, marginLeft: 10, marginTop: 20, paddingRight: Value ? 10 : 0 }}>{api.print('RegionalOfficeHyderabad', Value)}</Text>
                <Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 15, marginLeft: 10, marginTop: 2, paddingRight: Value ? 10 : 0 }}>Hyderabad: Office: 03, First floor Salman Towers, Opposite Royal Taj Hotel, Autobahn Road Hyderabad. </Text>

                <Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 15, marginLeft: 10, marginTop: 10, paddingRight: Value ? 10 : 0 }}>Office: 022-6112359, 022-3821369{'\n'}Cell: 0333-2636936 - 0336-3885425
</Text>

                <Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 15, marginLeft: 10, marginTop: 10, color: '#f8981d', paddingRight: Value ? 10 : 0 }}>{api.print('ContactUsof', Value)}</Text>

                <Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 15, marginLeft: 10, marginTop: 2, paddingRight: Value ? 10 : 0 }}>
A-17, Row-2, Block-B, N.C.E.C.H,Society Block 10-A, Opp Aladin Park,Gulshan-e-Iqbal, Karachi</Text>
                <Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 15, marginLeft: 10, marginTop: 10, paddingRight: Value ? 10 : 0 }}>Cell: 0300-3076882, 0331-3193769{'\n'}0300-0708898
</Text>
                <Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 15, marginLeft: 10, marginTop: 10, color: '#f8981d', paddingRight: Value ? 10 : 0 }}>{api.print('HelpLine', Value)}</Text>

                <Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 15, marginLeft: 10, marginTop: 2, paddingRight: Value ? 10 : 0 }}>022-6112359{'\n'}022-3821369{'\n'}0333-2636936</Text>
                <Text style={{ color: '#f8981d', fontFamily: 'f_nxbold', fontSize: 15, marginLeft: 10, marginTop: 10, paddingRight: Value ? 10 : 0 }}>Email</Text>
                <Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 15, marginLeft: 10, marginTop: 0, paddingRight: Value ? 10 : 0 }}>contact@ournotify.com{'\n'}support@ournotify.com{'\n'}sales@ournotify.com</Text>

              </View>


              <View style={{ marginTop: 30 }}>
                <Text style={{ color: '#fff', fontFamily: 'f_nxbold', fontSize: 15, marginLeft: 10, marginTop: 10, color: '#f8981d', paddingRight: Value ? 10 : 0 }}>{api.print('SendUsMessage', Value)}</Text>
              </View>
              <View>
                <Form>
                  <Item>
                    <Input placeholderTextColor='#fff' style={{ color: '#fff', fontFamily: 'f_nxlight', fontSize: 15 }} placeholder={api.print('FullName', Value)}

                      onChangeText={name => {

                        this.setState({ name })

                      }}
                    />
                  </Item>

                  <Item>
                    <Input placeholderTextColor="#fff" style={{ color: '#fff', fontFamily: 'f_nxlight', fontSize: 15 }} placeholder={api.print('PhoneNumber', Value)}
                      keyboardType='phone-pad'
                      onChangeText={phone => {

                        this.setState({ phone })

                      }}
                    />
                  </Item>

                  <Item>
                    <Input placeholderTextColor="#fff" style={{ color: '#fff', fontFamily: 'f_nxlight', fontSize: 15 }} placeholder={api.print('Subject', Value)}

                      onChangeText={subject => {

                        this.setState({ subject })

                      }}
                    />
                  </Item>

                  <Item >
                    <Textarea placeholderTextColor="#fff" rowSpan={5} style={{ color: '#fff', fontFamily: 'f_nxlight', flex: 1, marginTop: 10, fontSize: 15 }} placeholder={api.print('ProblemDetails', Value)}
                      onChangeText={problemDetail => {

                        this.setState({ problemDetail })

                      }}
                    />
                  </Item>

                  <Button
                    onPress={() => {

                      if (!this.state.progressVisible) {
                        this.submitTicket(this, this.state.name, this.state.phone, this.state.subject, this.state.problemDetail)
                      }
                    }}
                    block style={{ marginLeft: 20, marginRight: 20, borderRadius: 5, marginTop: 20, backgroundColor: '#f1c40f', marginBottom: 20 }}>
                    {!this.state.progressVisible &&
                      <Text style={{ fontFamily: 'f_nxbold', color: '#000' }}> {api.print('Submit', Value)} </Text>
                    }
                    {this.state.progressVisible &&
                      <ActivityIndicator />
                    }


                  </Button>
                </Form>



              </View>

            </Content>
            <Button transparent onPress={() => {

              this.props.navigation.goBack();

            }} style={{ position: 'absolute', top: 35, left: 5 }}>
              <Icon style={{ color: '#fff' }} name='arrow-back'> </Icon>

            </Button>
          </Container>

        </Root>
      </KeyboardAvoidingView>
    );
  }


  submitTicket(ref, name, phone, subject, problem) {

    if (name == '') {

      alert('Name is empty')
      return
    }
    if (phone == '') {

      alert('Phone Number is empty')
      return
    }
    if (subject == '') {

      alert('Subject is empty')
      return
    }
    if (problem == '') {

      alert('Problem is empty')
      return
    }
    this.setState({ progressVisible: true })
    var myParams = 'tab=support&subject=' + subject
      + '&details=' + problem + '&name=' + name + '&phone=' + phone;
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url = 'http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
    http.open('POST', url, true);
    http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
    http.onreadystatechange = function () {//Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {

        ref.setState({ progressVisible: false })
        ojson = JSON.parse(http.response)

        //alert(ojson.msg)

        if (ojson.status == 1) {
          alert('Request Submited Successfully')
          ref.props.navigation.goBack()

        }
      }

    }
    http.send(myParams);

  }
}
