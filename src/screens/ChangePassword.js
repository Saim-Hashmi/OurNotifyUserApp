import React, { Component } from "react";
import {
  AppRegistry,
  AsyncStorage,
  StatusBar,
  ActivityIndicator,
Image,
  StyleSheet, // CSS-like styles
  KeyboardAvoidingView,Dimensions, Keyboard,
  View // Container component
} from "react-native";
import AutoHeightImage from 'react-native-auto-height-image';
import { Container,Text, Header, Left, Body, Right ,
  Icon,Title,Button, Content,TouchableOpacity,Toast,
  Card,CardItem,Form,Label,
  Item, Input,List,ListItem, Fab ,Root,Drawer,
                                  Thumbnail,
                                  Spinner} from 'native-base';
import Axios from 'axios';
import api from '../utils/api'

import Constants from 'expo-constants';
import * as Font from 'expo-font';
const width = Dimensions.get('window').width


export default class ChangePassword extends Component {
  constructor() {
    super();
    this.state = {
      oldpass: '', 
      password: '', 
      confirmpass: '',
      userId: ''

    };
  }

  componentDidMount(){
    Font.loadAsync({
      "f_bold": require('../../assets/fonts/Cairo-Bold.ttf'),
      "f_nxbold": require('../../assets/fonts/Nexa_bold.otf'),
      "f_nxlight": require('../../assets/fonts/Nexa_Light.otf'),
      "f_regular": require('../../assets/fonts/Cairo-Regular.ttf'),
      "f_light": require('../../assets/fonts/Cairo-Light.ttf'),
  
    }).then(()=>{
      this.setState({ fontLoaded: true })
    })    

    AsyncStorage.getItem("userdata").then((val) => {

        json = JSON.parse(val)
        console.log('Device:==>> ' + val);  
        this.setState({ userId: json.id })
  
      })
}

  
  render() {

    if(!this.state.fontLoaded) return <View/>
    return (
        <Root>

      <KeyboardAvoidingView style={{flex: 1}} behavior="padding">
      <Container style={{backgroundColor:'#f6f6f6'}}>
        <StatusBar
               backgroundColor="#F27368"
               barStyle="light-content"
            />

            <Image style={{position:'absolute',top:0,bottom:0,left:0,right:0}} source={require('../imgs/blue_grad.png')}></Image>

            <View style={{ alignItems: 'center', marginBottom: 20 }}>


<AutoHeightImage
    width={width - 200}
    style={{ resizeMode: 'contain', marginTop: 35, }} source={require('../imgs/ournotify_ovl.png')}></AutoHeightImage>

</View>

<Button transparent onPress={() => {

this.props.navigation.replace('HomeScreenRouter')

}} style={{ position: 'absolute', marginTop: 35 }}>
<Icon style={{ color: '#fff' }} name='arrow-back'> </Icon>
</Button>


            <Content showsVerticalScrollIndicator={false} style={{marginLeft:30,marginRight:30,height:'60%',}}>

                <Image source={require('../imgs/1.png')} 
                    style={{resizeMode: 'contain', width: 150, height: 150, alignSelf: 'center', marginTop: 30, marginBottom: 50 }}
                />

<Item regular style={{borderRadius:7,backgroundColor:'#ffffff',marginTop:10}}>
   <Icon name='key'></Icon>
  <Input value={this.state.oldpass} style={{fontFamily: 'f_nxlight'}} placeholder='Old Password'  secureTextEntry={true} onChangeText={oldpass => this.setState({ oldpass })} />
</Item>

<Item regular style={{borderRadius:7,backgroundColor:'#ffffff',marginTop:10}}>
    <Icon name='key'></Icon>
  <Input value={this.state.password} style={{fontFamily: 'f_nxlight'}} placeholder='New Password'  secureTextEntry={true} onChangeText={password => this.setState({ password })} />
</Item>

 <Item regular style={{borderRadius:7,backgroundColor:'#ffffff',marginTop:10}}>
   <Icon name='key'></Icon>
  <Input value={this.state.confirmpass} style={{fontFamily: 'f_nxlight'}} placeholder='Confirm Password'  secureTextEntry={true} onChangeText={confirmpass => this.setState({ confirmpass })} />
</Item>
<Button block onPress={() => {  this.updatePassword(this) }} style={{borderRadius:7,backgroundColor:'#ffbe2f',marginTop:30}}>
            <Text style={{color: '#000', fontFamily: 'f_nxlight'}}>Change Password</Text>
</Button>
</Content>


     </Container>

      </KeyboardAvoidingView>
      </Root>
    );
}

updatePassword(ref) {
    Keyboard.dismiss()

    let { oldpass, password, confirmpass, userId } = ref.state;
    if (oldpass.length == 0 || password.length == 0 || confirmpass.length == 0) {
        Toast.show({text: 'Invalid Password', duration: 2000})
    } else if (password != confirmpass) {
        Toast.show({text: 'Password Not Matched', duration: 2000})       
    } else {
        Axios.get('http://ournotify.com/administration/service.php?tab=change_password&cpassword='+oldpass+'&npassword='+password+'&user_id='+userId)
        .then(function (response) {
          console.log('Password: '+JSON.stringify(response.data));
            if(response.data.status == 1){
                Toast.show({text: 'Password Updated', duration: 2000})

                ref.setState({
                    oldpass: '', password: '', confirmpass: ''
                })
            }
    
        })
        .catch(function (error) {
          console.log(error);
        });

    }
} //method


}


