/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow
 */

import React, {Component} from 'react';
import {AsyncStorage,Platform, StyleSheet, View,Image,StatusBar,Dimensions,TouchableOpacity} from 'react-native';
import { Item, Icon, Input, Content, Button, Container, Text, ListItem, Header, Title, Body, Left, Right, Fab } from 'native-base';
import DateTimePicker from "react-native-modal-datetime-picker";
const width = Dimensions.get('window').width
import AutoHeightImage from 'react-native-auto-height-image';
import { ProgressDialog } from 'react-native-simple-dialogs';
export default class Notifications extends Component {
// #1055A9
    static navigationOptions = {

      header:null,
       
      };

    
constructor(){
    super();
    this.state={
      progressVisible:false,
  movement_on:false    ,
  notif:null ,
  vehicleId:0
    }
}

componentWillMount(){
    AsyncStorage.getItem("userdata").
    then((val)=>{
          json = JSON.parse(val)
          this.setState({userId:json.tid})
          this.getGeofencing(this,json.tid);

            
    })

}
  render() {
  //  var data = 'POLYGON((25.375992991946944 68.33712581545115, 25.37833186858469 68.35834041237831, 25.35753848225482 68.3586998283863, 25.352989556260912 68.33353031426668))'
    
  
    // alert('ss')
    return (
       
      <Container  >
        <ProgressDialog
    visible={this.state.progressVisible}
    title="Progress Dialog"
    message="Please, wait..."
/>
      
    <View style={{alignItems:'center',marginBottom:20,backgroundColor:'#063085',paddingBottom:10}}>
    <AutoHeightImage
          width={width-200}
          style={{resizeMode:'contain',marginTop:35,}} source={require('../imgs/ournotify_ovl.png')}></AutoHeightImage>
           <Button transparent onPress={()=>{
          
          this.props.navigation.goBack();

        }} style={{position:'absolute',top:"45%"}}>
<Icon style={{color:'#fff'}} name='arrow-back'> </Icon>
      
</Button> 
    </View>  


      <Content style={{backgroundColor:'#fff'}}>
      
     {this.state.notif!=null && this.printItems(this.state.notif)}
        
       </Content>
   
       <Fab
           
            direction="up"
            containerStyle={{ }}
            style={{ backgroundColor: '#5067FF' }}
            position="bottomRight"
            onPress={() => {
                this.props.navigation.navigate('AddGeofnecing')
            }}>
            <Icon name="add" />
           
          </Fab>     
      </Container>
    ); 
  }
  getGeofencing(ref,user_id){
   
    this.setState({progressVisible:true})
   
      var myParams = 'tab=get_geofences&user_id='+user_id;
      // console.log(myParams);
      var http = new XMLHttpRequest();
      var url = 'http://ournotify.com/traccar_service/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
      http.open('POST', url, true);
      http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
      http.onreadystatechange =  function() {//Call a function when the state changes.
      
          if(http.readyState == 4 && http.status == 200) {
  
              // console.log(http.response);
              ref.setState({progressVisible:false})
              ojson=JSON.parse(http.response)
            
              notif= ojson.result;

              ref.setState({notif})            
                        
          }
          
      }
      http.send(myParams);
  
  }
  deleteGeofence(ref,geofence_id){
   
    this.setState({progressVisible:true})
   
      var myParams = 'tab=delete_geofenceing&geofence_id='+geofence_id;
      // console.log(myParams);
      var http = new XMLHttpRequest();
      var url = 'http://ournotify.com/traccar_service/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
      http.open('POST', url, true);
      http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
      http.onreadystatechange =  function() {//Call a function when the state changes.
      
          if(http.readyState == 4 && http.status == 200) {
  
             
            ref.getGeofencing(ref,ref.state.userId)
      
                    
          }
          
      }
      http.send(myParams);
  
  }
  printItems(list,ref){

    if(  list.length < 1 ){
       return  <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
       <Text>No geofencing added yet</Text>
   </View>

    }

    return list.map((item,i)=>{
        return  (         
        <View>
        
        <ListItem icon onPress={()=>{
         this.props.navigation.navigate('ShowGeofenceOnMap',{item:JSON.stringify(item)})
        }}>
            <Left>
              <Icon name='navigate'></Icon>
            </Left>
            <Body>
          <View flexDirection='row'>  
          <Text style={{color:'#000',fontFamily:'f_regular',fontSize:18}}>Name: </Text>
          <Text style={{color:'#34495e',fontFamily:'f_light',fontSize:18}}>{item.name}</Text>
        </View>
            </Body>
            <Right>
              <Button transparent onPress={()=>{
                
                // this.deleteGeofence(this,item.id)
                // alert(JSON.stringify(item)) 


                // this.checkGeofence(this,user_id,item.id)

              }}>
                <Icon active name="close-circle" style={{color:'#333',fontSize:20}} />
              </Button>
              
            </Right>
          </ListItem>
        
      
        
          <Item style={{flex:1,height:1,}}></Item>
     
    </View>)

        
    })
  }

  checkGeofence(ref,user_id, geofence_id) {

    this.setState({ progressVisible: true })

    var myParams = 'tab=check_geofence&user_id=' + user_id+'&geofence_id=' + geofence_id;
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url = 'http://ournotify.com/traccar_service/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
    http.open('POST', url, true);
    http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
    http.onreadystatechange = function () {//Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {

          console.log('----check geofence '+http.response)
      }

    }
    http.send(myParams);

  }
}

