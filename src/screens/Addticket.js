import React, { Component } from 'react';
import {  Platform, StyleSheet, Text, View, Image, StatusBar, Dimensions, TouchableOpacity } from 'react-native';
import { Icon, Input, ScrollView, Button, Box, List, Spinner, Toast, HStack, VStack, Center, Heading, TextArea } from 'native-base';
import Ionicons from '@expo/vector-icons/Ionicons';
import api from '../utils/api'
const width = Dimensions.get('window').width
import AutoHeightImage from 'react-native-auto-height-image';
import AsyncStorage from '@react-native-async-storage/async-storage';
export default class AddTicket extends Component {
  // #1055A9
  static navigationOptions = {

    header: null,

  };


  constructor() {
    super();
    this.state = {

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
        const json = JSON.parse(val)
        this.setState({ userId: json.id })


      })
  }
  render() {
    let Value = this.state.lang
    return (
      <Box flex={1}>
        <Box flex={1} bg="#052a7a">
          <Box alignItems="center" mb={5} bg="#063085" pb={3}>
            <AutoHeightImage
              width={width - 200}
              style={{ resizeMode: 'contain', marginTop: 35, }} source={require('../imgs/ournotify_ovl.png')}></AutoHeightImage>
           
          </Box>
          <Box>
            <Text style={{ textAlign: 'center', color: '#fff', fontFamily: 'f_nxbold', fontSize: 18 }}>{api.print('SubmitTicket', Value)}</Text>
          </Box>
          <VStack space={4} px={5} mt={4}>
            <Text style={{ color: '#fff', textAlign: 'center', fontFamily: 'f_nxlight' }}>{api.print('IfyouanyProblem', Value)}</Text>
            
            <Box borderBottomWidth={1} borderColor="white" pb={1}>
              <Input
                placeholder={api.print('Subject', Value)}
                placeholderTextColor="white"
                color="white"
                variant="unstyled"
                style={{ fontFamily: 'f_nxlight', paddingRight: Value ? 10 : 0 }}
                onChangeText={subject => this.setState({ subject })}
              />
            </Box>

            <Box borderBottomWidth={1} borderColor="white" pb={1}>
              <TextArea
                placeholder={api.print('ProblemDetails', Value)}
                placeholderTextColor="white"
                color="white"
                variant="unstyled"
                h={20}
                style={{ fontFamily: 'f_nxlight', paddingRight: Value ? 10 : 0 }}
                onChangeText={problemDetail => this.setState({ problemDetail })}
              />
            </Box>

            <Button
              bg="#ffc239"
              rounded="md"
              mt={4}
              onPress={() => this.submitTicket(this, this.state.subject, this.state.problemDetail)}
            >
              <Text style={{ fontFamily: 'f_nxbold', color: '#000' }}> {api.print('Submit', Value)} </Text>
            </Button>
          </VStack>
          <Button
            variant="unstyled"
            onPress={() => this.props.navigation.goBack()}
            style={{ position: 'absolute', top: 35, left: 10 }}
          >
            <Icon as={Ionicons} name='arrow-back' color="white" />
          </Button>
        </Box>
      </Box>
    );
  }


  submitTicket(ref, subject, problem) {
    if (!subject || subject.trim() === "") {
      alert("Subject is empty");
      return;
    }
    if (!problem || problem.trim() === "") {
      alert("Problem is empty");
      return;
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
            console.warn("JSON Parse Error in Addticket.js", e, http.response);
            return;
        }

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
