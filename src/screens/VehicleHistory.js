/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow
 */

import React, {Component} from 'react';
import {Platform, StyleSheet, Text, View,Image,ScrollView,Dimensions} from 'react-native';
import { Item, Icon, Input, Content, Button, Container, List, ListItem, Header, Title, Body, Left, Right } from 'native-base';
import MapView, { Marker } from 'react-native-maps';
import AutoHeightImage from 'react-native-auto-height-image';
const width = Dimensions.get('window').width

 
const packagesList = [
  {val:'2000 KM',text:'Total Distance'},
  {val:'23 KM/H',text:'Average Speed'},
  {val:'0.00 KM/H',text:'Current Speed'}
 ];
export default class VehicleSelect extends Component {
// #1055A9
    static navigationOptions = {
       header:null,
       
      };

    
constructor(){
    super();
    this.state={
        region: {
           
            latitude: 37.78825,
            longitude: -122.4324,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
        
        },
    }
}
  render() {
    return (
       
      <Container>
      
      <Image style={{position:'absolute',top:0,bottom:0,left:0,right:0}} source={require('../imgs/blue_grad.png')}></Image>
    
    <View style={{alignItems:'center',marginBottom:20}}>
    <AutoHeightImage
          width={width-200}
          style={{resizeMode:'contain',marginTop:35,}} source={require('../imgs/ournotify_ovl.png')}></AutoHeightImage>
        <View style={{padding:10,marginTop:30,position:'absolute',top:0,alignSelf:'flex-start'}}>
<Icon name='menu' style={{color:'#fff'}}/>


</View>
    </View>  
   
       
       <View style={{flex:1}}>
       <MapView
       style={{flex:1}}
    initialRegion={{
      latitude: 25.375172,
      longitude: 68.348776,
      latitudeDelta: 0.0922,
      longitudeDelta: 0.0421,
    }}
    
  >
   <Marker coordinate={{
            latitude: 25.375172,
            longitude: 68.348776,}}
            image ={require('../imgs/marker_icon.png')}

             >
        
        </Marker>
  </MapView>

       </View>
       <View style={{position:'absolute',bottom:0,}}  >
     


       <AutoHeightImage
          width={width}
          style={{resizeMode:'contain',}} source={require('../imgs/gray_grad.png')}></AutoHeightImage>


       <ScrollView  style={{backgroundColor:'#1f1f1d',paddingTop:50,paddingBottom:20 }} horizontal={true}>
           {this.displayPackages(this, packagesList)}
         </ScrollView>

       </View>
       
      </Container>
    );
  }


  displayPackages(ref, list) {
    return list.map((item, index) => {
      return <View key={index} style={{ justifyContent: 'center', alignItems: 'center'}}>

    <View style={{paddingLeft:40,paddingRight:40,paddingTop:15,paddingBottom:15,backgroundColor:'#2d2a28',margin:10,borderRadius:10}}>
  <Text style={{color:'#fff',fontSize:20}}>{item.val}</Text>
      <View style={{backgroundColor:'#fff',height:3,width:30,borderRadius:30,marginTop:10,marginBottom:10}}>
        <View/>
      </View>

    <Text style={{color:'#fff',fontSize:13}}>{item.text}</Text>
    </View>
       
      </View>
 
    })
  }
}

