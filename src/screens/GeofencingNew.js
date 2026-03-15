
import React, { Component } from 'react';
import {  Platform, StyleSheet, Text, View, Image, ActivityIndicator, Dimensions, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Icon, Input, ScrollView as NBScrollView, Button, Box, List, Spinner, Toast, HStack, VStack, Center, Heading, Container } from 'native-base';
import Placeholder, { Line, Media } from "rn-placeholder";
import AsyncStorage from '@react-native-async-storage/async-storage';
const width = Dimensions.get('window').width
import MapView, { Marker, Polyline, Polygon } from 'react-native-maps';
import DateTimePicker from "react-native-modal-datetime-picker";
import moment from 'moment'
import { Dialog, ProgressDialog } from 'react-native-simple-dialogs';
import Axios from 'axios'
import AutoHeightImage from 'react-native-auto-height-image';
import { TextInput } from 'react-native-gesture-handler';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import Constants from 'expo-constants';
import AnimatedPolyline from "react-native-maps-animated-polyline";



mapStyle = [
  {
    "featureType": "all",
    "elementType": "labels.text.fill",
    "stylers": [
      {
        "saturation": 36
      },
      {
        "color": "#000000"
      },
      {
        "lightness": 40
      }
    ]
  },
  {
    "featureType": "all",
    "elementType": "labels.text.stroke",
    "stylers": [
      {
        "visibility": "on"
      },
      {
        "color": "#000000"
      },
      {
        "lightness": 16
      }
    ]
  },
  {
    "featureType": "all",
    "elementType": "labels.icon",
    "stylers": [
      {
        "visibility": "off"
      }
    ]
  },
  {
    "featureType": "administrative",
    "elementType": "geometry.fill",
    "stylers": [
      {
        "color": "#000000"
      },
      {
        "lightness": 20
      }
    ]
  },
  {
    "featureType": "administrative",
    "elementType": "geometry.stroke",
    "stylers": [
      {
        "color": "#000000"
      },
      {
        "lightness": 17
      },
      {
        "weight": 1.2
      }
    ]
  },
  {
    "featureType": "landscape",
    "elementType": "geometry",
    "stylers": [
      {
        "color": "#000000"
      },
      {
        "lightness": 20
      }
    ]
  },
  {
    "featureType": "poi",
    "elementType": "geometry",
    "stylers": [
      {
        "color": "#000000"
      },
      {
        "lightness": 21
      }
    ]
  },
  {
    "featureType": "road.highway",
    "elementType": "geometry.fill",
    "stylers": [
      {
        "color": "#000000"
      },
      {
        "lightness": 17
      }
    ]
  },
  {
    "featureType": "road.highway",
    "elementType": "geometry.stroke",
    "stylers": [
      {
        "color": "#000000"
      },
      {
        "lightness": 29
      },
      {
        "weight": 0.2
      }
    ]
  },
  {
    "featureType": "road.arterial",
    "elementType": "geometry",
    "stylers": [
      {
        "color": "#000000"
      },
      {
        "lightness": 18
      }
    ]
  },
  {
    "featureType": "road.local",
    "elementType": "geometry",
    "stylers": [
      {
        "color": "#000000"
      },
      {
        "lightness": 16
      }
    ]
  },
  {
    "featureType": "transit",
    "elementType": "geometry",
    "stylers": [
      {
        "color": "#000000"
      },
      {
        "lightness": 19
      }
    ]
  },
  {
    "featureType": "water",
    "elementType": "geometry",
    "stylers": [
      {
        "color": "#000000"
      },
      {
        "lightness": 17
      }
    ]
  }
]


export default class GeofencingNew extends Component {
  // #1055A9
  static navigationOptions = {

    header: null,

  };

  onSwipe(gestureName, gestureState) {
    const { SWIPE_UP, SWIPE_DOWN, SWIPE_LEFT, SWIPE_RIGHT } = swipeDirections;
    this.setState({ gestureName: gestureName });
    switch (gestureName) {
      case SWIPE_UP:
        this.setState({ backgroundColor: 'red' });
        break;
      case SWIPE_DOWN:
        this.setState({ backgroundColor: 'green' });
        break;
      case SWIPE_LEFT:
        this.setState({ backgroundColor: 'blue' });
        break;
      case SWIPE_RIGHT:
        this.setState({ backgroundColor: 'yellow' });
        break;
    }
  }

  isExist() {
    var arr = this.state.geofenceArray;
    var name = ""
    var geofencename = this.state.geofencename
    for (let i = 0; i < arr.length; i++) {
      let gf = arr[i];
      name = gf['name']
      if (name.trim().toLowerCase() == geofencename.trim().toLowerCase()) {
        // alert('Name Already Exist')
        return true
      }
    }

    return false
  }

  constructor() {
    super();
    var t = moment()
    var oneday = 1000 * 60 * 60 * 24;

    let second = moment(t - (oneday * 1)).format('DD,MMM YYYY');
    let third = moment(t - (oneday * 2)).format('DD,MMM YYYY');

    this.state = {
      newArr: [],
      deletedialog: false,
      isNormal: true,
      marker_arr: [],
      marker_arr2: [],
      start_date_dial: false,
      tru_date_dial: false,
      startDate: '',
      endDate: '',
      deviceId: '0',
      addEnable: false,
      geofenceArray: [],
      selectedGeofence: null,
      pointOfInt: [],
      userId: '0',
      devices: [],
      showDevice: false,
      searched: false,
      searchcords: {},
      gefenceId: 0


    }
  }

  UNSAFE_componentWillMount() {


    AsyncStorage.getItem("selected_device").then((val) => {
      let json = JSON.parse(val)
      this.setState({ deviceId: json.device_id })


    })
    AsyncStorage.getItem("userdata").
      then((val) => {
        console.log('====>>> ' + val);

        let json = JSON.parse(val)
        this.setState({ userId: json.tid })
        this.getGeofencing(this, json.tid);


      })
    //  this. getDevices(this)


  }
  render() {
    // alert(JSON.stringify(this.state.pointOfInt))
    // alert(JSON.stringify(this.state.arr))

    return (
      <View style={{ flex: 1 }}>

        <Container>
          <Box height={Constants.statusBarHeight} bg="transparent" />

          <Dialog
            onTouchOutside={() => { this.setState({ deletedialog: false }) }}
            dialogStyle={{ borderRadius: 15 }}
            visible={this.state.deletedialog}>
            <Box>
              <Center>
                <Text style={{ margin: 5, color: '#1D6A89', fontSize: 20, fontFamily: 'f_nxbold' }}>Confirmation</Text>
              </Center>
              <Box w="100%" bg="#eee" h={0.5} mt={1} mb={3} />
              <Text style={{ fontFamily: 'f_nxlight', fontSize: 18 }}>Are you sure want to delete geofence</Text>
              <HStack space={4} justifyContent="flex-end" mt={5}>
                <TouchableOpacity
                  onPress={() => {
                    this.setState({ deletedialog: false })
                    this.checkGeofence(this, this.state.userId, this.state.gefenceId)
                  }}>
                  <Text style={{ textAlign: 'center', fontFamily: 'f_regular', color: 'green' }}>Yes</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => {
                    this.setState({ deletedialog: false })
                  }}>
                  <Text style={{ textAlign: 'center', fontFamily: 'f_regular', color: 'red' }}>No</Text>
                </TouchableOpacity>
              </HStack>
            </Box>
          </Dialog>

          {Platform.OS == 'android' &&
            <ProgressDialog
              visible={this.state.progressVisible}
              title="Processing"
              message="Please, wait..."
            />
          }
          <Dialog
            visible={this.state.dialogVisible}
            onTouchOutside={() => this.setState({ dialogVisible: false })} >
            <Box>
              <Text style={{ fontSize: 15, fontFamily: 'f_regular' }}>Enter name for geofencing</Text>

              <TextInput
                style={{ borderColor: '#ccc', borderWidth: 1, borderRadius: 5, marginTop: 5, fontFamily: 'f_regular', padding: 10 }}
                multiline={true}
                numberOfLines={4}
                onChangeText={(geofencename) => this.setState({ geofencename })}
                value={this.state.geofencename} />
              <Button
                bg="#ffc239"
                rounded="md"
                mt={4}
                onPress={() => {
                  var arr = this.state.geofenceArray;
                  if (arr.length > 0) {
                    if (this.isExist()) {
                      alert('Name already taken')
                    } else {
                      let json = this.latlngToParams(this.state.pointOfInt)
                      this.setState({ dialogVisible: false })
                      this.addGeofence(this, json, this.state.userId)
                    }
                  } else {
                    let json = this.latlngToParams(this.state.pointOfInt)
                    this.setState({ dialogVisible: false })
                    this.addGeofence(this, json, this.state.userId)
                  }
                }}
              >
                <Text style={{ color: '#000', alignSelf: 'center', fontFamily: 'f_regular' }}>Add Geofence</Text>
              </Button>
            </Box>
          </Dialog>

          {/* <View style={{marginTop: 10}}> */}
          <Box ml={8} alignItems="center" w="100%">
            <GooglePlacesAutocomplete
              placeholder={'Search Location'}
              minLength={2} // minimum length of text to search
              returnKeyType={'search'} // Can be left out for default return key https://facebook.github.io/react-native/docs/textinput.html#returnkeytype
              listViewDisplayed={false}    // true/false/undefined
              fetchDetails={true}
              renderDescription={row => row.description} // custom description render
              onPress={(data, details = null) => { // 'details' is provided when fetchDetails = true

                let latitude = details.geometry.location.lat
                let longitude = details.geometry.location.lng

                this.setState({
                  searchcords: { cords: { latitude: latitude, longitude: longitude } },
                  searched: true,
                })

                this.fit(this);

              }}
              getDefaultValue={() => {
                return ''; // text input default value
              }}

              query={{
                // available options: https://developers.google.com/places/web-service/autocomplete
                key: 'AIzaSyApKsWmzTd9S-oZEhMTQ_k5s7TsUNxCVWo',

                language: 'en', // language of the results
                types: 'geocode' // default: 'geocode'
              }}
              styles={{
                textInputContainer: {
                  width: '100%',
                  // backgroundColor: '#062c7d',
                  backgroundColor: 'transparent',

                  height: 50,
                  borderRadius: 0,
                  borderTopColor: 'transparent',
                  borderBottomColor: 'transparent',
                  paddingBottom: 8,

                  alignItems: 'center',
                },
                textInput: {
                  color: '#333',
                },
                listView: {
                  width: '100%',
                },
                row: {
                  height: 60,
                  alignItems: 'center',
                  backgroundColor: '#fff',
                },
                description: {
                  alignItems: 'center',
                },
                predefinedPlacesDescription: {
                  color: '#1faadb',
                }
              }}

              currentLocation={false} // Will add a 'Current location' button at the top of the predefined places list
              currentLocationLabel="Current location"
              nearbyPlacesAPI='GooglePlacesSearch' // Which API to use: GoogleReverseGeocoding or GooglePlacesSearch
              GoogleReverseGeocodingQuery={{
                // available options for GoogleReverseGeocoding API : https://developers.google.com/maps/documentation/geocoding/intro
              }}
              GooglePlacesSearchQuery={{
                // available options for GooglePlacesSearch API : https://developers.google.com/places/web-service/search
                rankby: 'distance',
                types: 'food'
              }}
              filterReverseGeocodingByTypes={['locality', 'administrative_area_level_1']} // filter the reverse geocoding results by types - ['locality', 'administrative_area_level_1',] if you want to display only cities
              debounce={200} // debounce the requests in ms. Set to 0 to remove debounce. By default 0ms.
            // renderRightButton={() => 
            //   <Button
            //   transparent
            //   onPress={() => {
            //     alert('Working Done')
            //   }}>
            //   <Icon name="search" style={{ color: '#333' }} />
            // </Button>    
            // }
            />
          </Box>
          {/* </View>        */}


          <MapView
            ref={map => {this.map = map}}
            style={{ flex: 1 }}
            moveOnMarkerPress={false}
            // customMapStyle={mapStyle}
            mapPadding={{
              top: 70,
              right: 10,
              bottom: 170,
              left: 10
            }}
            mapType={this.state.isNormal ? 'standard' : 'hybrid'}

            onPress={(event) => {
              if (this.state.searched) {
                this.setState({ searched: false })
              }

              if (this.state.addEnable) {
                if(this.state.geofenceArray.length <= 10){
                let coords = event.nativeEvent.coordinate;
                let pointOfInt = this.state.pointOfInt
                pointOfInt.push(coords)
                this.setState({ pointOfInt: pointOfInt, })
                }else {
                  alert('You can add max 10 geofences')
                }
              }
            }}
          >

            {this.state.searched ?
              <Marker
                coordinate={{ latitude: this.state.searchcords.cords.latitude, longitude: this.state.searchcords.cords.longitude }}
              // image={require('../imgs/marker_icon.png')}
              >
                <Icon name="flag" style={{ color: 'transparent' }}></Icon>

              </Marker>
              : null
            }

            {(this.state.marker_arr.length > 0 && !this.state.addEnable) &&
              <Polygon
                coordinates={this.state.marker_arr}
                strokeColor="#f1c40f" // fallback for when `strokeColors` is not supported by the map-provider

                strokeWidth={2}
              />
            }



            {(this.state.addEnable && this.state.pointOfInt.length > 0) &&
              this.print_markers2(this, this.state.pointOfInt)
            }
            {!this.state.addEnable &&
              this.print_markers(this, this.state.marker_arr2)
            }

            {(this.state.addEnable && this.state.pointOfInt.length > 0) &&
              <Polygon
                coordinates={this.state.newArr.concat(this.state.pointOfInt)}
                strokeColor="#f1c40f" // fallback for when `strokeColors` is not supported by the map-provider

                strokeWidth={2}
              />

            }





            {/* {(this.state.pointOfInt.length>2 && this.state.addEnable) && 
        <Polygon
            coordinates={this.state.pointOfInt}
            strokeColor="#fff" // fallback for when `strokeColors` is not supported by the map-provider
           
            strokeWidth={2}
          />
      } */}


          </MapView>

          <View style={{ position: 'absolute', bottom: 0, width: '100%' }} >

            <Image source={require('../imgs/gray_grad2.png')} style={{ resizeMode: 'contain', marginBottom: -4 }}></Image>

            <View style={{ backgroundColor: '#201f1d' }}>
              {this.state.addEnable && this.state.pointOfInt.length > 0 ?
                <Text style={{ color: 'white', fontFamily: 'f_nxlight', textAlign: 'center' }}>Tap on same marker to remove it</Text>
                :
                <Text style={{ color: 'white', fontFamily: 'f_nxlight', textAlign: 'center' }}>Tap on map to add markers</Text>
              }

              {
                // this.state.addEnable && 
                // <Text style={{color:'white',fontFamily:'f_nxlight',textAlign:'center'}}>Tap on map to add markers</Text>
              }



              <ScrollView style={{ paddingTop: 50, paddingBottom: 20 }} horizontal={true}>
                {this.displayPackages(this, this.state.geofenceArray)}
              </ScrollView>
            </View>
          </View>



          <Button style={{ alignSelf: 'flex-end', width: 60, height: 60, borderRadius: 50, marginBottom: 10, marginRight: 10 }} transparent
            onPress={() => {
              this.setState({
                isNormal: !this.state.isNormal
              })
            }}
          >

            <Image style={{
              width: 60, height: 60, resizeMode: 'contain',
            }} source={require('../../src/imgs/ico_satliteView.png')} />


          </Button>


          <Button
            variant="unstyled"
            style={{ position: 'absolute', width: 60, height: 60, borderRadius: 30, top: 20, left: 0 }}
            onPress={() => {
              this.props.navigation.goBack()
            }}
          >
            <Icon as={Icon} name='arrow-back' color="black" />
          </Button>
          {this.state.selectedGeofence != null &&
            <View style={{ position: 'absolute', top: 40, right: 10, justifyContent: 'center', alignItems: 'center' }} >
              <Button success style={{ paddingLeft: 15, paddingRight: 15, height: 30, borderRadius: 10, backgroundColor: '#2ecc71' }}
                onPress={() => {
                  if (!this.state.showDevice) {
                    this.setState({ showDevice: true })
                    this.getDevices(this, this.state.userId, this.state.selectedGeofence.id)
                  } else {
                    this.setState({ showDevice: false, devices: [] })
                  }

                }}
              >

                <Text style={{ fontFamily: 'f_nxbold', color: '#fff' }}> Assign</Text>

              </Button>
              {this.state.showDevice &&
                <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                  <Icon name='arrow-dropdown' style={{ color: '#2ecc71', marginTop: -10 }} />
                  <View style={{ backgroundColor: '#2ecc71', width: 120, borderRadius: 10, marginTop: -10 }}>

                    {this.print_devices(this, this.state.devices)}
                  </View>
                </View>
              }
            </View>
          }
          {this.state.addEnable &&
            <Button style={{ position: 'absolute', paddingLeft: 15, paddingRight: 15, height: 30, borderRadius: 10, top: 40, right: 10 }} success
              onPress={() => {
                if (this.state.pointOfInt.length > 2) {
                  this.setState({
                    dialogVisible: true
                  })
                } else {
                  // alert('Please add atleast 3 points on map')
                  Toast.show({ text: 'Please add atleast 3 points on map', type: 'warning', duration: 3000 })
                }


              }}
            >

              <Text style={{ fontFamily: 'f_nxbold', color: '#fff' }}> Add Geofence</Text>

            </Button>
          }

          {/* // For Ios */}
          {this.state.progressVisible &&
            <View style={{
              position: 'absolute', left: 0,
              right: 0, top: 0, bottom: 0,
              alignItems: 'center', justifyContent: 'center',
              padding: 20
            }}>

              <ActivityIndicator size="large" color="#000" />

            </View>
          }


      </Container>
      </View>

    );
  }


  convertResultsToMarker(ref, results) {
    let latlngs = []

    results.map((result) => {
      // latlngs.push(result.geometry.location);
      let oth = { latitude: parseFloat(result.lat), longitude: parseFloat(result.lng) }
      latlngs.push({
        title: '',
        cords: oth
      })


    });
    this.setState({
      marker_arr2: latlngs
    })
    ref.fit(ref);
    console.log(JSON.stringify(latlngs));
    // this.createMarkerArray(latlngs) 

  }

  getGeofencing(ref, user_id) {

    this.setState({ progressVisible: true })

    var myParams = 'tab=get_geofences&user_id=' + user_id;
    console.log(myParams);
    var http = new XMLHttpRequest();

    var url = 'http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
    http.open('POST', url, true);
    http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
    http.onreadystatechange = function () {//Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {

        console.log(http.response);
        // alert(http.response)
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
            console.warn("JSON Parse Error in GeofencingNew.js", e, http.response);
            return;
        }

        let geofenceArray = [{ id: "-1", name: 'Add New' }]
        ojson.result.map((data) => {
          geofenceArray.push(data)
        })
        ref.setState({ geofenceArray: geofenceArray, progressVisible: false })



      }

    }
    http.send(myParams);

  }
  deleteGeofence(ref, geofence_id) {

    this.setState({ progressVisible: true })

    var myParams = 'tab=delete_geofenceing&geofence_id=' + geofence_id;
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url = 'http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
    http.open('POST', url, true);
    http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
    http.onreadystatechange = function () {//Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {


        ref.getGeofencing(ref, ref.state.userId)


      }

    }
    http.send(myParams);

  }


  checkGeofence(ref, user_id, geofence_id) {

    this.setState({ progressVisible: true })

    var myParams = 'tab=check_geofence&user_id=' + user_id + '&geofence_id=' + geofence_id;
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url = 'http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
    http.open('POST', url, true);
    http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
    http.onreadystatechange = function () {//Call a function when the state changes.

      ref.setState({ progressVisible: false })
      if (http.readyState == 4 && http.status == 200) {

        // ref.getGeofencing(ref, ref.state.userId)
        res = JSON.parse(http.response)
        if (res.status) {
          ref.UnlinkGeofence(ref, user_id, geofence_id)
        } else {
          // Alert.alert('This Geo fence is associated with one of your device(s) please un assign and try again!')
          Toast.show({ text: 'This Geo fence is associated with one of your device(s) please un assign and try again!', type: 'warning', duration: 3000 })
        }
      }

    }
    http.send(myParams);

  }

  UnlinkGeofence(ref, user_id, geofence_id) {

    this.setState({ progressVisible: true })
    field = { userId: user_id, geofenceId: geofence_id }

    var myParams = 'tab=traccar_custom&url=http://ournotify.com:8082/api/permissions/&rec_type=delete&fields=' + JSON.stringify(field);
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url = 'http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
    http.open('POST', url, true);
    http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
    http.onreadystatechange = function () {//Call a function when the state changes.

      ref.setState({ progressVisible: false })
      if (http.readyState == 4 && http.status == 200) {

        // res = JSON.parse(http.response)
        console.log('---- geofencing' + http.response)
        // Alert.alert('Success')
        ref.getGeofencing(ref, ref.state.userId)
      }

    }
    http.send(myParams);

  }

  print_markers2(ref, list) {

    return list.map((m, i) => {


      return <Marker
        coordinate={m}

        key={`marker-${i}`}
        image={Platform.OS == 'android'?require('../imgs/marker_icon.png'):undefined} 
         
        onPress={() => {
          poi = ref.state.pointOfInt
          poi.splice(i, 1);
          this.setState({ pointOfInt: poi, })
        }}

      >

      </Marker>
    })
  }
  print_markers(ref, list) {

    return list.map((m, i) => {
      return <Marker
        coordinate={m.cords}
        title={m.title}
        key={`marker-${i}`}
        image={Platform.OS == 'android'?require('../imgs/marker_icon.png'):undefined} 
         

      >
      </Marker>
    })
  }


  print_devices(ref, list) {
    if (list.length < 1) {
      return <Spinner color='blue' />
    }
    return list.map((m, i) => {
      // if (i == 0) {

      return <View>
        <Button transparent block
          style={{ alignSelf: 'flex-start' }}
          onPress={() => {
            gf = this.state.selectedGeofence
            this.setState({ devices: [] })
            this.addRemoveDevice(this, m.id, gf.id, m.already)
          }}
        >
          <Icon type="FontAwesome" style={{ fontSize: 20, color: m.already ? '#ffc239' : '#ccc' }} name='check-circle' />
          <Text style={{ fontFamily: 'f_nxbold', color: '#fff', fontSize: 10 }}>{m.name}</Text>
        </Button>

      </View>




    })
  }
  convertResultsToRequestv2(results) {
    latlngs = []
    results.map((result) => {
      // latlngs.push(result.geometry.location);
      latlngs.push({ latitude: parseFloat(result.lat), longitude: parseFloat(result.lng) }
      )

    });
    this.setState({
      marker_arr: latlngs
    })
    // console.log(JSON.stringify(latlngs));
    // this.createMarkerArray(latlngs) 

  }
  fit(ref) {
    setTimeout(function () {
      //Put All Your Code Here, Which You Want To Execute After Some Delay Time.
      if (ref.map != null) {
        ref.map.fitToElements(true);
      }
    }, 200);


  }
  displayPackages(ref, list) {
    return list.map((item, index) => {
      return <View key={index} style={{ justifyContent: 'center', alignItems: 'center', borderRadius: 7, height: 130 }}>
        <TouchableOpacity onPress={() => {
          ref.setState({ searched: false, showDevice: false })

          if (index != 0) {
            this.convertResultsToMarker(this, item.coords)
            this.convertResultsToRequestv2(item.coords)
            this.setState({ selectedGeofence: item, addEnable: false })
          } else {
            this.setState({ selectedGeofence: null, marker_arr: [], marker_arr2: [], addEnable: true })
          }

        }}>


          {index == 0 &&
            <View style={{ paddingLeft: 40, paddingRight: 40, paddingTop: 15, paddingBottom: 15, backgroundColor: '#ffbe2e', margin: 10, borderRadius: 10, alignItems: 'center' }}>
              <Text style={{ color: '#2e2b28', fontSize: 12, fontFamily: 'f_nxlight' }}>Add New</Text>
              <Icon type="FontAwesome" name='plus-circle' style={{ color: '#2e2b28', fontSize: 30 }}></Icon>
            </View>
          }
          {(index != 0) &&
            <View style={{ paddingLeft: 40, paddingRight: 40, paddingTop: 15, paddingBottom: 15, backgroundColor: '#2e2b28', margin: 10, borderRadius: 10 }}>
              <Text style={{ color: '#fff', fontSize: 12, fontFamily: 'f_nxlight' }}>Geofence Title</Text>
              <Text style={{ color: '#fff', fontSize: 22, fontFamily: 'f_nxbold' }}>{item.name}</Text>





              <TouchableOpacity
                onPress={() => {
                  // this.deleteGeofence(this, item.id)
                  // this.checkGeofence(this,this.state.userId,item.id)
                  // this.UnlinkGeofence(this,this.state.userId,item.id)
                  this.setState({ deletedialog: true, gefenceId: item.id })
                }}
                style={{ position: 'absolute', right: 0, top: 0, paddingRight: 10, paddingTop: 10, }}>
                <Icon name='close-circle' style={{ color: '#fff', fontSize: 20 }} ></Icon>
              </TouchableOpacity>


            </View>
          }
        </TouchableOpacity>
      </View>

    })
  }
  latlngToParams(latlng) {
    console.log(JSON.stringify(latlng));
    paramStr = ""
    latlng.map((latlng) => {
      console.log("====>  " + latlng);
      if (paramStr != '') paramStr += ", "
      paramStr += latlng.latitude + " " + latlng.longitude

    })
    // console.log(paramStr);
    var data = { id: -1, name: this.state.geofencename, description: '', 'area': "POLYGON((" + paramStr + "))", calendarId: '0' }

    return JSON.stringify(data);



  }
  addGeofence(ref, json, user_id) {


    this.setState({ progressVisible: true })
    var myParams = 'tab=traccar_custom&url=http://ournotify.com:8082/api/geofences&fields=' + json;
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url = 'http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
    http.open('POST', url, true);
    http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
    http.onreadystatechange = function () {//Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {

        console.log(http.response);
        if (http.response != '') {
          json = JSON.parse(http.response)
          ref.assigneGeofence(ref, user_id, json.id)
        }
        ref.setState({ progressVisible: false })
        // ref.getGeofencing(ref,ref.state.deviceId)




      }

    }
    http.send(myParams);

  }


  addRemoveDevice(ref, deviceId, geofence_id, shouldRemove) {




    fields = { deviceId: deviceId, geofenceId: geofence_id }
    json = JSON.stringify(fields)
    var myParams = 'tab=traccar_custom&url=http://ournotify.com:8082/api/permissions&fields=' + json;
    if (shouldRemove) {
      myParams += '&rec_type=DELETE'
    }
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url = 'http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
    http.open('POST', url, true);
    http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
    http.onreadystatechange = function () {//Call a function when the state changes.

      if (http.readyState == 4) {

        console.log('Assign Geofence: ' + http.response);

        // ref.setState({ progressVisible: false })

        ref.getDevices(ref, ref.state.userId, ref.state.selectedGeofence.id)



      }

    }
    http.send(myParams);

  }


  getDevices(ref, userId, geofenceId) {
    url = 'http://ournotify.com/administration/service.php?tab=get_gefence_devices&user_id=' + userId + '&geofence_id=' + geofenceId
    console.log(url);

    Axios.get(url)
      .then((res) => {
        // alert(JSON.stringify(res))
        json = res.data;
        if (json.code == 0) {
          ref.setState({ devices: json.result })
        }
      });
  }


  assigneGeofence(ref, user_id, geofence_id) {


    this.setState({ progressVisible: true })
    fields = { userId: user_id, geofenceId: geofence_id }
    json = JSON.stringify(fields)
    var myParams = 'tab=traccar_custom&url=http://ournotify.com:8082/api/permissions&fields=' + json;
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url = 'http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
    http.open('POST', url, true);
    http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
    http.onreadystatechange = function () {//Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {

        console.log('Assign Geofence: ' + http.response);

        ref.setState({ progressVisible: false })

        ref.getGeofencing(ref, user_id);



      }

    }
    http.send(myParams);

  }
}

