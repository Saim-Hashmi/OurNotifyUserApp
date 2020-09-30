import React, { Component } from 'react';
import { AsyncStorage, Platform, StyleSheet, Text, View, Image, StatusBar, Dimensions, TouchableOpacity } from 'react-native';
import { Item, Icon, Input, Content, Button, Container, List, ListItem, Header, Toast, Title, Body, Left, Right, Textarea, Form, H3 } from 'native-base';
import api from '../utils/api'
const width = Dimensions.get('window').width
import AutoHeightImage from 'react-native-auto-height-image';
import { Root } from "native-base";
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
      lang:null
    }
  }
  componentDidMount() {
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


      })
  }
  render() {
    let Value = this.state.lang
    return (
      <Root>
        <Container  style={{backgroundColor:'#052a7a'}}>
          <View style={{ alignItems: 'center', marginBottom: 20, backgroundColor: '#063085', paddingBottom: 10 }}>
            <AutoHeightImage
              width={width - 200}
              style={{ resizeMode: 'contain', marginTop: 35, }} source={require('../imgs/ournotify_ovl.png')}></AutoHeightImage>
           
          </View>
          <View >
            <Text style={{ textAlign: 'center', color: '#fff', fontFamily: 'f_nxbold', fontSize: 18 }}>{api.print('SubmitTicket', Value)}</Text>
          </View>
          <View>
            <Text style={{ color: '#fff', marginLeft: 20, marginRight: 20, textAlign: 'center', fontFamily: 'f_nxlight' }}>{api.print('IfyouanyProblem', Value)}  </Text>
            <Form style={{marginTop:20}}>
              <Item>
                <Input style={{ color: '#fff', fontFamily: 'f_nxlight', paddingRight : Value ? 10 : 0 }} placeholderTextColor='#fff' placeholder={api.print('Subject', Value)}

                  onChangeText={subject => {

                    this.setState({ subject })

                  }}
                />
              </Item>

              <Item >
                <Textarea rowSpan={5} placeholderTextColor='#fff' style={{ color: '#fff', fontFamily: 'f_nxlight', marginTop: 10,flex:1,  paddingRight : Value ? 10 : 0}} placeholder={api.print('ProblemDetails', Value)}
                  onChangeText={problemDetail => {

                    this.setState({ problemDetail })

                  }}
                />
              </Item>

              <Button
                onPress={() => {


                  this.submitTicket(this, this.state.subject, this.state.problemDetail)
                }}
                success block style={{ marginLeft: 20, marginRight: 20, borderRadius: 5, marginTop: 20 }}><Text style={{ fontFamily: 'f_nxbold', color: '#fff' }}> {api.print('Submit', Value)} </Text></Button>


            </Form>
          </View>
          <Button transparent onPress={() => {

this.props.navigation.goBack();

}} style={{ position: 'absolute', top: 35 }}>
<Icon style={{ color: '#fff' }} name='arrow-back'> </Icon>

</Button>
        </Container>
      </Root>
    );
  }


  submitTicket(ref, subject, problem) {

    if (subject == '') {

      alert('Subject is empty')
      return
    }
    if (problem == '') {

      alert('Problem is empty')
      return
    }
    this.setState({ progressVisible: true })
    var myParams = 'tab=addticket&user_id=' + this.state.userId + '&subject=' + subject + '&details=' + problem;
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url = 'http://ournotify.com/app_service/final_service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
    http.open('POST', url, true);
    http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
    http.onreadystatechange = function () {//Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {

        ref.setState({ progressVisible: false })
        ojson = JSON.parse(http.response)

        //alert(ojson.msg)

        if (ojson.status == 1) {
         alert('Ticket Submited Successfully')
          ref.props.navigation.goBack()
          
        }
      }

    }
    http.send(myParams);

  }
}
