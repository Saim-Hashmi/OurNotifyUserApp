/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow
 */

import React, { Component } from 'react';
import ImageLoad from 'react-native-image-placeholder';
import AutoHeightImage from 'react-native-auto-height-image';
import { Platform, StyleSheet, Text, View, Image, StatusBar, TouchableHighlight, Dimensions, AsyncStorage } from 'react-native';
import { Item, Icon, Input, Content, Button, Container, List, ListItem, Header, Title, Body, Left, Right, Toast, Root } from 'native-base';
const width = Dimensions.get('window').width;
import moment from 'moment';
import * as Font from 'expo-font';
import Axios from 'axios';


export default class VehicleSelect extends Component {
    constructor() {
        super()
        this.state = {
            carList: []


        }
    }



    componentDidMount() {
        AsyncStorage.getItem("userdata").
            then((val) => {
                json = JSON.parse(val)
                // alert(json.id)
                this.getDevices(this, json.id);
                //  this.props.navigation.replace('Home')

            })
        Font.loadAsync({
            "f_bold": require('../../assets/fonts/Cairo-Bold.ttf'),
            "f_regular": require('../../assets/fonts/Cairo-Regular.ttf'),
            "f_light": require('../../assets/fonts/Cairo-Light.ttf'),

        }).then(() => {
            this.setState({ fontLoaded: true })
        })

    }

    // #1055A9

    getDevices(ref, user_id) {

        var myParams = 'tab=devices&user_id=' + user_id;
        console.log(myParams);
        var http = new XMLHttpRequest();
        var url = 'http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
        http.open('POST', url, true);
        http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
        http.onreadystatechange = function () {//Call a function when the state changes.

            if (http.readyState == 4 && http.status == 200) {

                // alert(http.response)
                ojson = JSON.parse(http.response)

                if (ojson.status == 0) {

                    ref.setState({
                        carList: ojson.data
                    })

                    console.log('select : ' + http.response)

                    AsyncStorage.setItem('all_device', JSON.stringify(ojson.data))
                }



            }


        }
        http.send(myParams);
    }
    render() {
        return (
            <Root>

            <Container>


                <Image style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }} source={require('../imgs/blue_grad.png')}></Image>

                <View style={{ alignItems: 'center', marginBottom: 20 }}>


                    <AutoHeightImage
                        width={width - 200}
                        style={{ resizeMode: 'contain', marginTop: 35, }} source={require('../imgs/ournotify_ovl.png')}></AutoHeightImage>

                </View>

                <Button transparent onPress={() => {
                   
                //    AsyncStorage.getItem("selected_device").then((val) => {
                //         if (val != null && val != "" && val != undefined) {
                //             this.props.navigation.replace('HomeScreenRouter')
                //         }
                //     })

                AsyncStorage.getItem("userdata").
                then((val) => {
                  json = JSON.parse(val)
                  this.setState({userId: json.id})
  
                  AsyncStorage.getItem("usrToken").
                    then((val) => {
                      if (val != null) {
                        this.LogoutOutUser(json.id, val)
                      } else {
                        this.LogoutOutUser(json.id, "")
                      }
                    })
                })
    
                this.props.navigation.replace('Login');
                AsyncStorage.setItem('islogin', "0")
                AsyncStorage.setItem('selected_device', "0")
  
                


                }} style={{ position: 'absolute', marginTop: 35, right: 0 }}>
                    <Icon style={{ color: '#fff' }} name='log-out'> </Icon>
                </Button>

                {this.state.fontLoaded &&
                    <Content>

                        <List>

                            <View>
                                {this.printCarList(this.state.carList, this)}

                            </View>


                        </List>
                    </Content>}


            </Container>
            </Root>

        );

    }
    printCarList(list, ref) {
        return list.map((item, i) => {
            // console.log(item.model_image);

            return <TouchableHighlight key={'vehicle' + i} onPress={() => {
                var dt_str = moment(item.sub_ends).format('YYYY/MM/DD HH:mm:ss');
                milisec = moment(dt_str, "YYYY-MM-DD HH:mm:ss");
                // if (milisec > Date.now()) {
                    AsyncStorage.setItem('selected_device', JSON.stringify(item))
                    this.props.navigation.replace('HomeScreenRouter')
                // } else {
                //     // alert('Device is expired')
                //     Toast.show({text: 'Device is expired',type: "danger", duration: 3000})
                // }


            }}>
                <View flexDirection='row' style={{ backgroundColor: (i % 2) ? '#fff' : '#2c6dc6', height: 120 }}>
                    <View style={{ height: 120, justifyContent: 'center', alignItems: "center", width: '60%', }}>
                        <View>
                            <Text style={{ color: (i % 2) ? '#052a7a' : '#fff', fontSize: 22, fontFamily: 'f_nxlight' }}>{item.name}</Text>

                            <Text style={{ color: '#ffbe2e', fontSize: 16, fontFamily: 'f_nxbold' }}>{item.model_name}</Text>
                            <Text style={{ marginBottom: 5, color: (i % 2) ? '#052a7a' : '#fff', fontSize: 12, fontFamily: 'f_nxlight' }}>Exp: {moment(item.sub_ends).format('D MMMM YYYY')}</Text>

                        </View>
                    </View>

                    <View style={{ height: 120, justifyContent: 'center', alignItems: "center", width: '40%', }}>
                        <Image
                            style={{ position: 'relative', right: '-45%', width: 300, height: 120, resizeMode: 'contain' }}

                            source={{ uri: item.model_image + "_2.png" }}
                        />
                    </View>

                </View>


            </TouchableHighlight>

        })
    }

    LogoutOutUser(userId, fcmToken) {
        url = 'http://ournotify.com/administration/service.php?tab=logout_user&user_id=' + userId + '&device_id=' + fcmToken
        console.log('update : '+url)
        Axios.get(url)
          .then(function (response) {
            console.log('====== res Date: ' + JSON.stringify(response.data));
          })
          .catch(function (error) {
            console.log(error);
          });
      }
    


}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        // justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f6f6f6',
    },
    fldBorder: {
        borderWidth: 10,
        borderRadius: 10,
        borderColor: 'transparent',
        backgroundColor: '#f5f6fa'

    },
    instructions: {
        textAlign: 'center',
        color: '#333333',
        marginBottom: 5,
    },
});
