/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow
 */

import React, {Component} from 'react';
import {Platform, StyleSheet, Text, View,Image,AsyncStorage,Dimensions,TextInput} from 'react-native';
import { Item, Icon, Input, Content, Button, Container, List, ListItem, Header, Title, Body, Left, Right } from 'native-base';
import MapView, { Marker,Polygon  } from 'react-native-maps';
import AutoHeightImage from 'react-native-auto-height-image';
import { Dialog } from 'react-native-simple-dialogs';
import api from '../utils/api'
const width = Dimensions.get('window').width

 

export default class VehicleSelect extends Component {
// #1055A9
    static navigationOptions = {
       header:null,
       
      };

    
constructor(){
    super();
    this.state={
      pointOfInt : [],
      dialogVisible:false,
      geofencename:'',
      userId:'',
      lang:null
    }
}
componentDidMount(){
  AsyncStorage.getItem("language").then((val) => {
    if (val != null) {
      var parse = JSON.parse(val)
      this.setState({
        lang: parse
      })
    }
  })

  AsyncStorage.getItem("userdata").
  then((val)=>{
        json = JSON.parse(val)
        this.setState({userId:json.tid})
  })
}
  render() {
    let Value = this.state.lang
    return (
       
      <Container>
      
      <Dialog
    visible={this.state.dialogVisible}

    onTouchOutside={() => this.setState({dialogVisible: false})} >
    <View>
    <Text style={{fontSize:15,fontFamily:'f_regular'}}>{api.print('Enternameforgeofencing', Value)}
</Text>

    <TextInput
    style={{borderColor:'#ccc',borderWidth:1,borderRadius:5,marginTop:5,fontFamily:'f_regular'}}
    multiline={true}
    numberOfLines={4}
    onChangeText={(geofencename) => this.setState({geofencename})}
    value={this.state.geofencename}/>
         <Button  block  style={{alignSelf:'center',fontFamily:'f_regular',backgroundColor:'#ffc239',width:'80%',height:35,borderRadius:5,borderColor:'#000',borderWidth:1,marginTop:15,padding:5}} 
                  onPress={()=>{
                      json = this.latlngToParams(this.state.pointOfInt)
                      this.addGeofence(this,json)
                  }}  
                
                >
                <Text style={{color:'#000',alignSelf:'center',fontFamily:'f_regular'}}>{api.print('AddGeofence', Value)}
</Text>
                 
                </Button>
    </View>
</Dialog>
  
       
       <View style={{flex:1}}>
       <MapView
       style={{flex:1}}
    initialRegion={{
      latitude: 25.375172,
      longitude: 68.348776,
      latitudeDelta: 0.0922,
      longitudeDelta: 0.0421,
    }}
    onPress={ (event) =>{
      coords = event.nativeEvent.coordinate;
      pointOfInt =    this.state.pointOfInt 
      pointOfInt.push(coords)
   this.setState({pointOfInt:pointOfInt})
       } }
  >

  
    {/* {this.state.pointOfInt.length>0                &&
     <Polygon 
        coordinates={this.state.pointOfInt }
        strokeColor="#000" // fallback for when `strokeColors` is not supported by the map-provider
      
        strokeWidth={6}
	    />} */}
{
    this.print_markers(this,this.state.pointOfInt )
  }

  </MapView>

       </View>
      
       <Button  block  style={{alignSelf:'center',backgroundColor:'#ffc239',width:'80%',height:35,borderRadius:5,borderColor:'#000',borderWidth:1,bottom:10}} 
                  onPress={()=>{
                      this.setState({dialogVisible:true})
                  }}  
                
                >
                <Text style={{color:'#000',alignSelf:'center',fontFamily:'f_regular'}}>{api.print('AddGeofence', Value)}
</Text>
                 
                </Button>
       
      </Container>
    );
  }

  print_markers(ref, list) {
  
    return list.map((m, i) => {
     

        return <MapView.Marker
        coordinate={m}
        // title={m.title}
        key={`marker-${i}`}
         

       
      >
      <View>
         <Image style={{width:50,height:50,resizeMode:'contain'}} source={require('../imgs/marker_icon.png')}></Image>
         </View>
        {/* {check ? <View ><Image style={{ resizeMode: 'center', height: 30, width: 30 }} source={require('../imgs/marker_cheked.png')} /></View> : <View><Image style={{ resizeMode: 'center', height: 30, width: 30 }} source={require('../imgs/marker_un_cheked.png')} /></View>} */}
        {/* {check ? <View ><Image style={{ resizeMode: 'contain', height: 40, width: 40 }} source={require('../imgs/marker_cheked.png')} /></View> : <View><Image style={{ resizeMode: 'contain', height: 40, width: 40 }} source={require('../imgs/marker_un_cheked.png')} /></View>} */}

      </MapView.Marker>
    })
  }

  latlngToParams(latlng){
    console.log(JSON.stringify(latlng));
    paramStr = ""
    latlng.map((latlng)=>{
      console.log("====>  "+latlng);
      if(paramStr!='') paramStr+=", "
      paramStr += latlng.latitude +" "+latlng.longitude 
      
    })
   // console.log(paramStr);
   var data =  {id:-1, name:this.state.geofencename,description:'','area':"POLYGON(("+paramStr+"))",calendarId:'0'}

    return JSON.stringify(data);
    

              
  }
  addGeofence(ref,json){

   
    this.setState({progressVisible:true})
      var myParams = 'tab=traccar_custom&url=http://ournotify.com:8082/api/geofences&fields='+json;
      console.log(myParams);
      var http = new XMLHttpRequest();
      var url = 'http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
      http.open('POST', url, true);
      http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
      http.onreadystatechange =  function() {//Call a function when the state changes.
      
          if(http.readyState == 4 && http.status == 200) {
            
            console.log(http.response);
              if(http.response!=''){
                alert("Error occured please try again!")
              }
             ref.setState({progressVisible:false})
         
     
     
                   
          }
          
      }
      http.send(myParams);
  
  }


  assigneGeofence(ref,user_id,geofence_id){

   
    this.setState({progressVisible:true})
    fields = {userId:user_id,geofenceId:geofence_id}
    json = JSON.stringify(fields)
      var myParams = 'tab=traccar_custom&url=http://ournotify.com:8082/api/permissions&fields='+json;
      console.log(myParams);
      var http = new XMLHttpRequest();
      var url = 'http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
      http.open('POST', url, true);
      http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
      http.onreadystatechange =  function() {//Call a function when the state changes.
      
          if(http.readyState == 4 && http.status == 200) {
            
            console.log(http.response);
            
             ref.setState({progressVisible:true})
             ojson=JSON.parse(http.response)
  
     
     
                   
          }
          
      }
      http.send(myParams);
  
  }

}

