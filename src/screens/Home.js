/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow
 */

import { Component } from "react";
import {
  TouchableOpacity,
  Dimensions,
  View,
  Image,
  StatusBar,
  Share,
  Animated,
  Easing,
  Linking,
  Platform,
  BackHandler,
  Alert,
} from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { Icon, Button, Box, Text, Center, HStack } from "native-base";
import Ionicons from "@expo/vector-icons/Ionicons";

import MapView, { Marker, Polyline } from "react-native-maps";
import Axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import GestureRecognizer, {
  swipeDirections,
} from "react-native-swipe-gestures";
import moment from "moment";
import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});
import * as Device from "expo-device";
import Constants from "expo-constants";
import { Dialog, ProgressDialog } from "react-native-simple-dialogs";
import * as Font from "expo-font";
const width = Dimensions.get("window").width;

import { DotIndicator } from "react-native-indicators";
import AutoHeightImage from "react-native-auto-height-image";
import api from "../utils/api";

mapStyle = [
  {
    featureType: "all",
    elementType: "labels.text.fill",
    stylers: [
      {
        saturation: 36,
      },
      {
        color: "#000000",
      },
      {
        lightness: 40,
      },
    ],
  },
  {
    featureType: "all",
    elementType: "labels.text.stroke",
    stylers: [
      {
        visibility: "on",
      },
      {
        color: "#000000",
      },
      {
        lightness: 16,
      },
    ],
  },
  {
    featureType: "all",
    elementType: "labels.icon",
    stylers: [
      {
        visibility: "off",
      },
    ],
  },
  {
    featureType: "administrative",
    elementType: "geometry.fill",
    stylers: [
      {
        color: "#000000",
      },
      {
        lightness: 20,
      },
    ],
  },
  {
    featureType: "administrative",
    elementType: "geometry.stroke",
    stylers: [
      {
        color: "#000000",
      },
      {
        lightness: 17,
      },
      {
        weight: 1.2,
      },
    ],
  },
  {
    featureType: "landscape",
    elementType: "geometry",
    stylers: [
      {
        color: "#000000",
      },
      {
        lightness: 20,
      },
    ],
  },
  {
    featureType: "poi",
    elementType: "geometry",
    stylers: [
      {
        color: "#000000",
      },
      {
        lightness: 21,
      },
    ],
  },
  {
    featureType: "road.highway",
    elementType: "geometry.fill",
    stylers: [
      {
        color: "#000000",
      },
      {
        lightness: 17,
      },
    ],
  },
  {
    featureType: "road.highway",
    elementType: "geometry.stroke",
    stylers: [
      {
        color: "#000000",
      },
      {
        lightness: 29,
      },
      {
        weight: 0.2,
      },
    ],
  },
  {
    featureType: "road.arterial",
    elementType: "geometry",
    stylers: [
      {
        color: "#000000",
      },
      {
        lightness: 18,
      },
    ],
  },
  {
    featureType: "road.local",
    elementType: "geometry",
    stylers: [
      {
        color: "#000000",
      },
      {
        lightness: 16,
      },
    ],
  },
  {
    featureType: "transit",
    elementType: "geometry",
    stylers: [
      {
        color: "#000000",
      },
      {
        lightness: 19,
      },
    ],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [
      {
        color: "#000000",
      },
      {
        lightness: 17,
      },
    ],
  },
];

export default class HomeScreen extends Component {
  // #1055A9
  static navigationOptions = {
    header: null,
  };

  springValue = new Animated.Value(1);
  scaleValue = new Animated.Value(0.5);

  constructor() {
    super();
    this.springValue = new Animated.Value(1);
    this.scaleValue = new Animated.Value(0.5);

    this.state = {
      cardata: null,
      address: null,
      hidePanel: true,
      isNormal: true,
      fontLoaded: false,
      sharing_prog: false,
      shareTimeDialog: false,
      map_polyline: [],
      lang: null,
      // xvalue: new Animated.Value(-20),
      region: {
        latitude: 37.78825,
        longitude: -122.4324,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      },
      isDialoge: false,
      isActiveUserDialoge: false,
      isDeviceExpDialog: false,
      usrToken: "",
      userId: "",
    };
  }

  UNSAFE_componentWillMount() {}

  componentWillUnmount() {
    clearInterval(this.state.interval_id);
  }

  // aeee
  isDeviceExpired(ref, deviceId) {
    // console.log('url->> ' + 'http://ournotify.com/administration/service.php?tab=is_expired&vehicle_id=' + deviceId)
    let url =
      "http://ournotify.com/administration/service.php?tab=is_expired&vehicle_id=" +
      deviceId;
    Axios.get(url)
      .then(function (response) {
        // alert('res: ' + JSON.stringify(response.data))
        if (response.data.code == "0") {
          ref.setState({ isDeviceExpDialog: true });
        }
      })
      .catch(function (error) {
        console.log("isDeviceExpired Error: ", error);
      });
  }

  AutoLogoutUser(ref, userId) {
    Axios.get(
      "http://ournotify.com/administration/service.php?tab=is_valid&user_id=" +
        userId,
    )
      .then(function (response) {
        // console.log('res: ' + JSON.stringify(response.data));
        if (response.data.code == "0") {
          AsyncStorage.setItem("islogin", "0");
          ref.setState({ isActiveUserDialoge: true });
          // alert("AutoLogoutUser")
        }
      })
      .catch(function (error) {
        console.log("AutoLogoutUser Error: ", error);
      });
  }

  forceAppUpdate(ref) {
    Axios.get("http://ournotify.com/app_service/version.php")
      .then(function (response) {
        console.log("res: " + JSON.stringify(response.data));
        if (response.data.version > "7.0") {
          ref.setState({ isDialoge: true });
        }
      })
      .catch(function (error) {
        console.log("forceAppUpdate Error: ", error);
      });
  }

  componentDidMount() {
    // alert("aaaa")
    if (Platform.OS != "ios") {
      this.forceAppUpdate(this);
    }
    AsyncStorage.getItem("language").then((val) => {
      if (val != null) {
        var parse = JSON.parse(val);
        this.setState({
          lang: parse,
        });
      }
    });

    NetInfo.addEventListener(this.handleFirstConnectivityChange);

    NetInfo.fetch().then((connectionInfo) => {
      if (connectionInfo.type == "none") {
        this.setState({ noconnection: true });
      } else {
        this.setState({ noconnection: false });
      }
      console.log(
        "Initial, type: " +
          connectionInfo.type +
          ", effectiveType: " +
          connectionInfo.effectiveType,
      );
    });
    this.registerForPushNotificationsAsync();

    AsyncStorage.getItem("userdata").then((val) => {
      if (val != null) {
        let json = JSON.parse(val);
        let theuserid = json.id;

        let { id, username, password, contact } = json;
        this.checkLogin(this, id, contact, password);
        this.AutoLogoutUser(this, theuserid);

        AsyncStorage.getItem("usrToken").then((val3) => {
          if (val3 != null) {
            this.UpdateDeviceId(theuserid, val3);
          } else {
            //   this.UpdateDeviceId(json.id, "")
          }
        });
        this.setState({ userId: theuserid });
      }
    });

    Notifications.addNotificationResponseReceivedListener((response) => {
      this.props.navigation.navigate("Notifications");
    });

    AsyncStorage.getItem("selected_device").then((val) => {
      if (val != null && val != "") {
        json = JSON.parse(val);
        console.log("Device:==>> " + val);
        this.setState({ deviceId: json.device_id, device: json });
        if (json.device_id != undefined) {
          this.data(this, json.device_id);
        } else {
          this.props.navigation.replace("VehicleSelect");
        }

        this.isDeviceExpired(this, json.id); // Is Device Expired
        this.startInterval();
      } else {
        this.props.navigation.replace("VehicleSelect");
      }
    });

    Font.loadAsync({
      f_bold: require("../../assets/fonts/Cairo-Bold.ttf"),
      f_nxbold: require("../../assets/fonts/Nexa_bold.otf"),
      f_nxlight: require("../../assets/fonts/Nexa_Light.otf"),
      f_regular: require("../../assets/fonts/Cairo-Regular.ttf"),
      f_light: require("../../assets/fonts/Cairo-Light.ttf"),
    }).then(() => {
      this.setState({ fontLoaded: true });
    });
  }

  startInterval() {
    interval_id = setInterval(() => {
      this.data(this, this.state.deviceId);
    }, 1000 * 15);
    this.setState({ interval_id: interval_id });
  }
  spring() {
    this.springValue.setValue(0.9);
    Animated.spring(this.springValue, {
      toValue: 1,
      friction: 1,
    }).start();
  }

  data(ref, deviceId) {
    var myParams = "tab=get_device_current_location&deviceid=" + deviceId;
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url =
      "http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf";
    http.open("POST", url, true);
    http.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    http.onreadystatechange = function () {
      //Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {
        // alert(http.response)
        // console.log('response home : ' + http.response);

        let __res = http.response;
        if (
          typeof __res === "string" &&
          !__res.trim().startsWith("{") &&
          !__res.trim().startsWith("[")
        ) {
          let __start = __res.indexOf("{");
          let __end = __res.lastIndexOf("}");
          if (__start > -1 && __end > -1) {
            __res = __res.substring(__start, __end + 1);
          }
        }
        let ojson;
        try {
          ojson = JSON.parse(__res);
        } catch (e) {
          console.warn("JSON Parse Error in Home.js", e, http.response);
          return;
        }
        if (ojson.code == 0) {
          ref.setState({
            cardata: ojson.result,
          });

          lat = ojson.result.latitude;
          lng = ojson.result.longitude;
          var n_map_polyline = ref.state.map_polyline.concat([
            { latitude: parseFloat(lat), longitude: parseFloat(lng) },
          ]);
          // n_map_polyline.push(
          //   { }
          // )
          ref.setState({
            map_polyline: n_map_polyline,
          });
          // alert(JSON.stringify(ref.state.map_polyline))
          ref.fit(ref);
          ref.getAddress(ref, lat, lng);
        }
      } else {
        console.log("http.readyState" + http.readyState);
      }
    };
    http.send(myParams);
  }
  onSwipeUp(gestureState) {
    this.setState({ myText: "You swiped up!" });
  }

  onSwipeDown(gestureState) {
    this.setState({ myText: "You swiped down!" });
  }

  onSwipeLeft(gestureState) {
    this.setState({ myText: "You swiped left!" });
  }

  onSwipeRight(gestureState) {
    this.setState({ myText: "You swiped right!" });
  }

  onSwipe(gestureName, gestureState) {
    const { SWIPE_UP, SWIPE_DOWN, SWIPE_LEFT, SWIPE_RIGHT } = swipeDirections;
    this.setState({ gestureName: gestureName });
    switch (gestureName) {
      case SWIPE_UP:
        // if (this.state.hidePanel) {
        //   this.fit(this)
        //   // this.fadeValue = new Animated.Value(0.8)
        //   // this._moveAnimation()
        //   this.setState({ hidePanel: false });
        // }
        break;
      case SWIPE_DOWN:
        // if (!this.state.hidePanel) {
        //   this.fit(this)
        //   // this._fadeAnimation()
        // //  this.xvalue = new Animated.Value(-30)
        //   this.setState({ hidePanel: true });
        // }

        break;
      case SWIPE_LEFT:
        this.setState({ backgroundColor: "blue" });
        break;
      case SWIPE_RIGHT:
        this.setState({ backgroundColor: "yellow" });
        break;
    }
  }

  fit(ref) {
    setTimeout(function () {
      //Put All Your Code Here, Which You Want To Execute After Some Delay Time.
      if (ref.map != null) {
        ref.map.fitToElements(true);
      }
    }, 200);
  }
  buttonMarginTop = new Animated.Value(0);
  xvalue = new Animated.Value(-30);
  fadeValue = new Animated.Value(1);

  _moveAnimation = () => {
    Animated.timing(this.xvalue, {
      toValue: 15,
      duration: 500,
      easing: Easing.back(),
    }).start();
  };

  _fadeAnimation = () => {
    Animated.timing(this.fadeValue, {
      toValue: 1,
      duration: 350,
      easing: Easing.back(),
    }).start();
  };

  handleFirstConnectivityChange = (connectionInfo) => {
    if (connectionInfo.type == "none") {
      this.setState({ noconnection: true });
    } else {
      this.setState({ noconnection: false });
    }

    console.log(
      "First change, type: " +
        connectionInfo.type +
        ", effectiveType: " +
        connectionInfo.effectiveType,
    );
  };

  MesgBeforeExpireDevice() {
    // milisec = moment(moment('2019-07-03 00:00:00').format('YYYY/MM/DD HH:mm:ss'), "YYYY-MM-DD HH:mm:ss");
    // var dt = new Date(milisec);
    // dt.setDate(dt.getDate() - this.state.day);
    // var selectedTime = moment(dt).format('YYYY/MM/DD')
    // var currentDate = moment(new Date()).format('YYYY/MM/DD')
    // if (currentDate == selectedTime) {
    //   //  alert(currentDate)
    // } else {
    //   //alert('time is more')
    // }
    // console.log(selectedTime)
  }

  UpdateDeviceId(userId, fcmToken) {
    url =
      "http://ournotify.com/administration/service.php?tab=update_device_id&user_id=" +
      userId +
      "&user_mode=0&device_id=" +
      fcmToken;
    // console.log('update : ' + url)
    Axios.get(url, {
      headers: {
        "User-Agent": "Ournotify-App",
      },
      timeout: 10000,
    })
      .then(function (response) {
        // console.log('====== res Date: ' + JSON.stringify(response.data));
      })
      .catch(function (error) {
        console.log("UpdateDeviceId Error: ", error);
      });
  }

  render() {
    // alert(moment().toISOString())
    let Value = this.state.lang;
    if (this.state.cardata == null || !this.state.fontLoaded) {
      return (
        <Box flex={1}>
          <Image
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: 0,
              right: 0,
            }}
            source={require("../imgs/blue_grad.png")}
          />
          <Center mt={100}>
            <AutoHeightImage
              width={width - 150}
              style={{ resizeMode: "contain" }}
              source={require("../imgs/full_app_icon.png")}
            />
          </Center>
          <Center mt={10}>
            <DotIndicator color="#fff" />
          </Center>
        </Box>
      );
    }

    const config = {
      velocityThreshold: 0.3,
      directionalOffsetThreshold: 80,
    };

    return (
      <GestureRecognizer
        onSwipe={(direction, state) => this.onSwipe(direction, state)}
        onSwipeUp={(state) => this.onSwipeUp(state)}
        onSwipeDown={(state) => this.onSwipeDown(state)}
        onSwipeLeft={(state) => this.onSwipeLeft(state)}
        onSwipeRight={(state) => this.onSwipeRight(state)}
        config={config}
        style={{
          flex: 1,
          backgroundColor: this.state.backgroundColor,
        }}
      >
        <Box flex={1}>
          <ProgressDialog
            visible={this.state.sharing_prog}
            title="Sharing..."
            message="Please, wait..."
          />

          {/* Is Device Expired */}

          {/* Auto Logout User */}
          <Dialog
            dialogStyle={{ borderRadius: 15 }}
            visible={this.state.isActiveUserDialoge}
          >
            <View>
              <View
                style={{
                  alignContent: "center",
                  backgroundColor: "transparent",
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "row",
                }}
              >
                <Text
                  style={{
                    margin: 5,
                    color: "#1D6A89",
                    fontSize: 20,
                    fontFamily: "f_nxbold",
                  }}
                >
                  {api.print("PleaseLogin", Value)}
                </Text>
              </View>
              <View
                style={{
                  width: "100%",
                  backgroundColor: "#eee",
                  height: 1,
                  marginTop: 5,
                  marginBottom: 10,
                }}
              >
                <View></View>
              </View>
              <Text style={{ fontFamily: "f_nxlight", fontSize: 18 }}>
                {" "}
                {api.print("needtologin", Value)}
              </Text>

              <TouchableOpacity
                style={{ marginTop: 20, alignSelf: "center" }}
                onPress={() => {
                  this.props.navigation.replace("Login");
                }}
              >
                <Text style={{ textAlign: "center", fontFamily: "f_nxlight" }}>
                  {" "}
                  {api.print("Okay", Value)}
                </Text>
              </TouchableOpacity>
            </View>
          </Dialog>

          {/* Force Update App Dialog */}
          <Dialog
            dialogStyle={{ borderRadius: 15 }}
            visible={this.state.isDialoge}
          >
            <View>
              <View
                style={{
                  alignContent: "center",
                  backgroundColor: "transparent",
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "row",
                }}
              >
                <Text
                  style={{
                    margin: 5,
                    color: "#1D6A89",
                    fontSize: 20,
                    fontFamily: "f_nxbold",
                  }}
                >
                  {" "}
                  {api.print("Update", Value)}
                </Text>
              </View>
              <View
                style={{
                  width: "100%",
                  backgroundColor: "#eee",
                  height: 1,
                  marginTop: 5,
                  marginBottom: 10,
                }}
              >
                <View></View>
              </View>
              <Text style={{ fontFamily: "f_nxlight", fontSize: 18 }}>
                {api.print("Ournotifynewupdate", Value)}
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  width: "100%",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <TouchableOpacity
                  style={{ marginTop: 20, width: "50%" }}
                  onPress={() => {
                    BackHandler.exitApp();
                  }}
                >
                  <Text
                    style={{ textAlign: "center", fontFamily: "f_nxlight" }}
                  >
                    {api.print("Close", Value)}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={{ marginTop: 20, width: "50%" }}
                  onPress={() => {
                    // const APP_STORE_LINK = 'itms://itunes.apple.com/us/app/apple-store/myiosappid?mt=8';
                    const PLAY_STORE_LINK =
                      "market://details?id=com.ournotify.app";

                    if (Platform.OS == "ios") {
                      // Linking.openURL(APP_STORE_LINK).catch(err => console.error('An error occurred', err));
                    } else {
                      Linking.openURL(PLAY_STORE_LINK).catch((err) =>
                        console.error("An error occurred", err),
                      );
                    }
                  }}
                >
                  <Text
                    style={{ textAlign: "center", fontFamily: "f_nxlight" }}
                  >
                    {api.print("GoToPlayStore", Value)}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </Dialog>

          <Dialog visible={this.state.noconnection}>
            <View>
              <View
                style={{
                  justifyContent: "center",
                  alignItems: "center",
                  padding: 30,
                }}
              >
                <Image
                  source={require("../imgs/no_connection.png")}
                  style={{
                    tintColor: "#ccc",
                    width: 100,
                    height: 100,
                    resizeMode: "contain",
                  }}
                ></Image>
                <Text
                  style={{
                    color: "#ccc",
                    fontFamily: "f_nxbold",
                    fontSize: 18,
                    marginTop: 10,
                  }}
                >
                  {api.print("NoInternetConnection", Value)}
                </Text>

                <View
                  style={{
                    backgroundColor: "#ccc",
                    height: 1,
                    width: "100%",
                    marginTop: 20,
                  }}
                />
              </View>

              <Button
                block
                style={{
                  alignSelf: "center",
                  backgroundColor: "#ccc",
                  width: "80%",
                  height: 35,
                  borderRadius: 5,
                  marginTop: -5,
                }}
                onPress={() => {
                  this.setState({ noconnection: false });
                  this.props.navigation.replace("Safemode");
                }}
              >
                <Text style={{ color: "#000", alignSelf: "center" }}>
                  {api.print("EnterSafemode", Value)}{" "}
                </Text>
              </Button>
            </View>
          </Dialog>

          <Dialog
            visible={this.state.shareTimeDialog}
            onTouchOutside={() => this.setState({ shareTimeDialog: false })}
          >
            <View>
              <Text
                style={{
                  color: "#000",
                  fontFamily: "f_nxbold",
                  textAlign: "center",
                  fontSize: 16,
                }}
              >
                {api.print("SELECTTIMEFORLOCATIONSHARE", Value)}
              </Text>

              <Button
                bg="#ffc239"
                rounded="md"
                onPress={() => {
                  this.getShareLink(this, this.state.device, "1", "15 MINUTES");
                  this.setState({ shareTimeDialog: false });
                }}
                mt={2}
              >
                <Text style={{ color: "#000" }}>
                  {api.print("MINUTESfif", Value)}
                </Text>
              </Button>
              <Button
                bg="#ffc239"
                rounded="md"
                onPress={() => {
                  this.getShareLink(this, this.state.device, "2", "30 MINUTES");
                  this.setState({ shareTimeDialog: false });
                }}
                mt={2}
              >
                <Text style={{ color: "#000" }}>
                  {api.print("MINUTESthi", Value)}
                </Text>
              </Button>
              <Button
                bg="#ffc239"
                rounded="md"
                onPress={() => {
                  this.getShareLink(this, this.state.device, "3", "1 Hour");
                  this.setState({ shareTimeDialog: false });
                }}
                mt={2}
              >
                <Text style={{ color: "#000" }}>
                  {api.print("Hour", Value)}
                </Text>
              </Button>
            </View>
          </Dialog>

          <Dialog
            visible={this.state.shareDialog}
            onTouchOutside={() => this.setState({ shareDialog: false })}
          >
            <View>
              <Text
                style={{
                  color: "#000",
                  fontFamily: "f_nxbold",
                  textAlign: "center",
                  fontSize: 16,
                }}
              >
                {api.print("SHAREYOURVEHICLELOCATION", Value)}
              </Text>
              <Button
                bg="#ffc239"
                rounded="md"
                onPress={() => {
                  link =
                    "Click here to see current location of *" +
                    this.state.device.name +
                    "*\n";
                  Share.share(
                    {
                      message:
                        link +
                        "http://maps.google.com/maps?daddr=" +
                        this.state.cardata.latitude +
                        "," +
                        this.state.cardata.longitude +
                        " (Device Location)",
                      title: "Device CurrentLocation",
                    },
                    {
                      dialogTitle: "Device CurrentLocation",
                    },
                  );
                  this.setState({ shareDialog: false });
                }}
                mt={4}
              >
                <Text style={{ color: "#000" }}>
                  {api.print("SHARECURRENTLOCATION", Value)}
                </Text>
              </Button>
              <Button
                bg="#ffc239"
                rounded="md"
                onPress={() => {
                  this.setState({ shareDialog: false, shareTimeDialog: true });
                }}
                mt={2}
              >
                <Text style={{ color: "#000" }}>
                  {api.print("SHARELIVELOCATION", Value)}
                </Text>
              </Button>
            </View>
          </Dialog>

          <StatusBar backgroundColor="#e7eff1" barStyle="dark-content" />

          {this.state.hidePanel ? (
            <Animated.View
              style={{
                backgroundColor: "#fff",
                paddingLeft: 20,
                paddingRight: 20,
                alignItems: "center",
                transform: [{ scale: this.fadeValue }],
              }}
            >
              <Text
                style={{
                  color: "#000",
                  fontSize: 22,
                  marginTop: "10%",
                  fontFamily: "f_nxlight",
                }}
              >
                {this.state.device.name}
              </Text>
              <Text
                style={{
                  color: "#777777",
                  fontSize: 14,
                  marginTop: -5,
                  fontFamily: "f_nxbold",
                }}
              >
                {this.state.device.model_name}
              </Text>

              <Image
                style={{
                  marginTop: 10,
                  width: 300,
                  height: 120,
                  resizeMode: "contain",
                }}
                source={{ uri: this.state.device.model_image + "_2.png" }}
              ></Image>

              <View
                style={{
                  width: "100%",
                  marginTop: 20,
                  marginLeft: 20,
                  marginBottom: 10,
                }}
              >
                <View flexDirection="row" style={{ alignItems: "center" }}>
                  <Image
                    style={{ width: 25, height: 25, resizeMode: "contain" }}
                    source={require("../imgs/ico_cal.png")}
                  ></Image>

                  <Text
                    style={{
                      marginLeft: 10,
                      fontFamily: "f_nxbold",
                      fontSize: 12,
                    }}
                  >
                    {" "}
                    {moment(
                      moment(
                        this.state.cardata.time,
                        "YYYY-MM-DD HH:mm:ss",
                      ).toDate(),
                    ).format("DD-MMM-YYYY ")}{" "}
                  </Text>
                </View>

                <View
                  flexDirection="row"
                  style={{
                    alignItems: "center",
                    position: "absolute",
                    right: 20,
                  }}
                >
                  <Image
                    style={{ width: 25, height: 25, resizeMode: "contain" }}
                    source={require("../imgs/ico_time.png")}
                  ></Image>

                  <Text
                    style={{
                      marginLeft: 10,
                      fontFamily: "f_nxbold",
                      fontSize: 12,
                    }}
                  >
                    {" "}
                    {moment(
                      moment(
                        this.state.cardata.time,
                        "YYYY-MM-DD HH:mm:ss",
                      ).toDate(),
                    ).format("hh:mm a")}
                  </Text>
                </View>
              </View>
              <AutoHeightImage
                width={width - 50}
                source={require("../imgs/30.png")}
              />
              <View flexDirection="row">
                <View
                  flexDirection="row"
                  style={{ flex: 0.33, padding: 10, alignItems: "center" }}
                >
                  <Image
                    style={{ width: 20, height: 20, resizeMode: "contain" }}
                    source={require("../imgs/ico_wave.png")}
                  ></Image>
                  <View style={{ paddingLeft: 10 }}>
                    <Text
                      style={{
                        color: "#777777",
                        fontFamily: "f_nxbold",
                        fontSize: Value ? 15 : 10,
                      }}
                    >
                      {api.print("STATUS", Value)}
                    </Text>

                    <Text
                      style={{
                        color: "#000",
                        fontSize: 18,
                        marginTop: -2,
                        fontFamily: "f_nxbold",
                      }}
                    >
                      {this.getStatus(this.state.cardata.attributes)}
                    </Text>
                  </View>
                </View>
                <AutoHeightImage
                  width={5}
                  style={{ resizeMode: "contain" }}
                  source={require("../imgs/31.png")}
                />
                <View
                  flexDirection="row"
                  style={{ flex: 0.33, padding: 10, alignItems: "center" }}
                >
                  <Image
                    style={{ width: 20, height: 20, resizeMode: "contain" }}
                    source={require("../imgs/ico_key.png")}
                  ></Image>
                  <View style={{ paddingLeft: 10 }}>
                    <Text
                      style={{
                        color: "#777777",
                        fontFamily: "f_nxbold",
                        fontSize: Value ? 15 : 10,
                        marginBottom: Platform.OS == "ios" ? 5 : 0,
                      }}
                    >
                      {" "}
                      {api.print("Ignition", Value)}
                    </Text>

                    <Text
                      style={{
                        color: "#000",
                        fontSize: 18,
                        marginTop: -4,
                        fontFamily: "f_nxbold",
                      }}
                    >
                      {this.state.cardata.attributes.ignition ? "ON" : "OFF"}
                    </Text>
                  </View>
                </View>
                <AutoHeightImage
                  width={5}
                  style={{ resizeMode: "contain" }}
                  source={require("../imgs/31.png")}
                />
                <View
                  flexDirection="row"
                  style={{ flex: 0.33, padding: 10, alignItems: "center" }}
                >
                  <Image
                    style={{ width: 20, height: 20, resizeMode: "contain" }}
                    source={require("../imgs/ico_speed.png")}
                  ></Image>
                  <View style={{ paddingLeft: 10 }}>
                    <Text
                      style={{
                        color: "#777777",
                        fontFamily: "f_nxbold",
                        fontSize: Value ? 15 : 10,
                        marginBottom: Platform.OS == "ios" ? 5 : 0,
                        paddingRight: Value ? 30 : 0,
                      }}
                    >
                      {api.print("SPEED", Value)}
                    </Text>
                    <HStack space={1} alignItems="center">
                      <Text
                        style={{
                          color: "#000",
                          fontSize: 18,
                          marginTop: -4,
                          fontFamily: "f_nxbold",
                        }}
                      >
                        {parseFloat(this.state.cardata.speed).toFixed(2)}
                      </Text>
                      <Text
                        style={{
                          color: "#000",
                          fontSize: 8,
                          fontFamily: "f_nxbold",
                        }}
                      >
                        {" "}
                        KM/h
                      </Text>
                    </HStack>
                  </View>
                </View>
              </View>
              <View>
                <AutoHeightImage
                  width={width - 50}
                  source={require("../imgs/30.png")}
                />
                <View
                  flexDirection="row"
                  style={{
                    marginTop: 5,
                    paddingLeft: 10,
                    alignItems: "center",
                  }}
                >
                  <Image
                    style={{ width: 20, height: 20, resizeMode: "contain" }}
                    source={require("../imgs/29.png")}
                  ></Image>

                  <View style={{ width: "95%" }}>
                    <Text
                      style={{
                        color: "#777777",
                        fontFamily: "f_nxbold",
                        fontSize: 15,
                        paddingRight: Value ? 2 : 0,
                      }}
                    >
                      {" "}
                      {api.print("Address", Value)}{" "}
                    </Text>
                    <Text
                      style={{
                        color: "#000",
                        fontSize: 14,
                        marginTop: 0,
                        fontFamily: "f_nxbold",
                        lineHeight: 20,
                        marginRight: 10,
                        marginBottom: 10,
                      }}
                    >
                      {this.state.address == null
                        ? "LOADING"
                        : this.state.address}
                      .
                    </Text>
                  </View>
                </View>
              </View>
            </Animated.View>
          ) : null}

          <View style={{ flex: 1 }}>
            <MapView
              ref={(map) => {
                this.map = map;
              }}
              scrollEnabled={true}
              // customMapStyle={mapStyle}
              style={{ flex: 1 }}
              provider={this.props.provider}
              maxZoomLevel={this.state.isNormal ? 16 : 20}
              mapType={this.state.isNormal ? "standard" : "hybrid"}
              initiaRregion={{
                latitude: 25.375172,
                longitude: 68.348776,
                latitudeDelta: 0.0662,
                longitudeDelta: 0.055,
              }}
            >
              <Polyline
                coordinates={this.state.map_polyline}
                strokeColor="#000" // fallback for when `strokeColors` is not supported by the map-provider
                strokeWidth={6}
              />
              <Marker
                coordinate={{
                  latitude: parseFloat(this.state.cardata.latitude),
                  longitude: parseFloat(this.state.cardata.longitude),
                }}
              >
                <Image
                  style={{ width: 35, height: 35, resizeMode: "contain" }}
                  source={require("../imgs/marker_icon.png")}
                ></Image>
              </Marker>
            </MapView>

            {/* <Image style={{position:'absolute',top:0,left:0,right:0,height:25,resizeMode:'contain',width:'100%'}} source={require('../imgs/white_grad.png')}></Image> */}

            {this.state.hidePanel && (
              <TouchableOpacity
                onPress={() => {
                  this.setState({ hidePanel: false });
                  this.fit(this);
                }}
                style={{
                  justifyContent: "center",
                  position: "absolute",
                  bottom: 10,
                  left: 0,
                  right: 0,
                  alignItems: "center",
                }}
              >
                {/* <Image style={{
                  height: 30, resizeMode: 'contain', alignSelf: 'center',tintColor:'#333'
                }} source={require('../../src/imgs/swipe_up.png')} /> */}
                <Icon
                  as={Ionicons}
                  name="chevron-up-outline"
                  color="blue.500"
                />
                <Text
                  style={{
                    marginLeft: 10,
                    color: "blue",
                    fontFamily: "f_nxbold",
                    fontSize: 12,
                  }}
                >
                  {api.print("SHOWOPTIONS", Value)}
                </Text>
              </TouchableOpacity>
            )}
          </View>

          {!this.state.hidePanel && (
            <Animated.View
              style={{
                position: "absolute",
                top: 15,
                left: 0,
                right: 0,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "rgba(236, 240, 241,0.5)",
              }}
            >
              <Text
                style={{
                  color: "#333",
                  fontSize: 20,
                  marginTop: "10%",
                  fontFamily: "f_nxlight",
                }}
              >
                {this.state.device.name}
              </Text>
              <View
                flexDirection="row"
                style={{
                  alignItems: "center",
                  marginTop: 10,
                  paddingLeft: 30,
                  paddingRight: 30,
                }}
              >
                <Image
                  style={{
                    width: 20,
                    height: 20,
                    resizeMode: "contain",
                    tintColor: "#333",
                  }}
                  source={require("../imgs/29.png")}
                ></Image>

                <Text
                  style={{
                    marginLeft: 10,
                    color: "#333",
                    fontFamily: "f_nxbold",
                    fontSize: 14,
                    lineHeight: 20,
                  }}
                >
                  {this.state.address == null ? "LOADING" : this.state.address}
                  .{" "}
                </Text>
              </View>

              <View flexDirection="row" style={{ marginTop: 10 }}>
                <Image
                  style={{
                    width: 18,
                    height: 18,
                    resizeMode: "contain",
                    tintColor: "#333",
                  }}
                  source={require("../imgs/ico_time.png")}
                ></Image>

                <Text
                  style={{
                    marginLeft: 10,
                    color: "#333",
                    fontFamily: "f_nxbold",
                    fontSize: 12,
                  }}
                >
                  {" "}
                  {moment(
                    moment(
                      this.state.cardata.time,
                      "YYYY-MM-DD HH:mm:ss",
                    ).toDate(),
                  ).format("hh:mm a")}
                </Text>
              </View>
              <View
                flexDirection="row"
                style={{ alignItems: "center", marginTop: 10 }}
              >
                <Image
                  style={{
                    width: 18,
                    height: 18,
                    resizeMode: "contain",
                    tintColor: "#333",
                  }}
                  source={require("../imgs/ico_cal.png")}
                ></Image>

                <Text
                  style={{
                    marginLeft: 10,
                    color: "#333",
                    fontFamily: "f_nxbold",
                    fontSize: 12,
                  }}
                >
                  {" "}
                  {moment(
                    moment(
                      this.state.cardata.time,
                      "YYYY-MM-DD HH:mm:ss",
                    ).toDate(),
                  ).format("DD-MMM-YYYY ")}{" "}
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => {
                  this.setState({ hidePanel: true });
                  this.fit(this);
                }}
                style={{ alignItems: "center", marginTop: 10 }}
              >
                {/* <Image style={{ width: 18, height: 18, resizeMode: 'contain', tintColor: '#fff' }} source={require('../imgs/ico_cal.png')}></Image> */}

                <Text
                  style={{
                    marginLeft: 10,
                    color: "blue",
                    fontFamily: "f_nxbold",
                    fontSize: 12,
                  }}
                >
                  {" "}
                  {api.print("HIDEOPTIONS", Value)}{" "}
                </Text>
                <Icon
                  as={Ionicons}
                  name="chevron-down-outline"
                  color="blue.500"
                />
              </TouchableOpacity>
            </Animated.View>
          )}

          {/* // botom View */}
          {!this.state.hidePanel && (
            <Animated.View
              style={[
                { position: "absolute", bottom: 15, left: 0, right: 0 },
                {},
              ]}
            >
              <Button
                p={0}
                variant="unstyled"
                style={{
                  alignSelf: "flex-end",
                  width: 60,
                  height: 60,
                  marginBottom: 10,
                  marginRight: 10,
                }}
                onPress={() => {
                  Linking.openURL(
                    "http://maps.google.com/maps?daddr=" +
                      this.state.cardata.latitude +
                      "," +
                      this.state.cardata.longitude +
                      " (" +
                      this.state.cardata.name +
                      " Location)",
                  );
                }}
              >
                <Image
                  style={{ width: 60, height: 60, resizeMode: "contain" }}
                  source={require("../../src/imgs/ico_normal_view.png")}
                />
              </Button>
              <Button
                variant="unstyled"
                p={0}
                style={{
                  alignSelf: "flex-end",
                  width: 60,
                  height: 60,
                  marginRight: 10,
                  marginBottom: 10,
                }}
                onPress={() => {
                  this.setState({
                    isNormal: !this.state.isNormal,
                  });
                }}
              >
                <Image
                  style={{
                    width: 60,
                    height: 60,
                    resizeMode: "contain",
                  }}
                  source={require("../../src/imgs/ico_satliteView.png")}
                />
              </Button>
              {Platform.OS != "ios" && (
                <Button
                  bg="#ffc239"
                  rounded="md"
                  mx={10}
                  onPress={() => {
                    this.setState({ shareDialog: true });
                  }}
                >
                  <Text style={{ color: "#000" }}>
                    {api.print("SHARE", Value)}
                  </Text>
                </Button>
              )}
            </Animated.View>
          )}
          <TouchableOpacity
            style={{ position: "absolute", right: 10, top: 35 }}
            onPress={() => {
              this.props.navigation.navigate("Notifications");
            }}
          >
            <Image
              style={{ resizeMode: "contain", width: 30, height: 30 }}
              source={require("../imgs/1.png")}
            ></Image>
          </TouchableOpacity>
        </Box>
        <View
          style={{ padding: 10, marginTop: 15, position: "absolute", top: 0 }}
        >
          <TouchableOpacity
            onPress={() => {
              this.props.navigation.openDrawer();
            }}
          >
            <Icon
              as={Ionicons}
              name="menu"
              color={this.state.hidePanel ? "black" : "gray.700"}
              size="lg"
            />
          </TouchableOpacity>
        </View>
        {this.state.isDeviceExpDialog && (
          <View
            style={{
              position: "absolute",
              backgroundColor: "#fff",
              bottom: 0,
              top: 0,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <View>
              <View
                style={{
                  alignContent: "center",
                  backgroundColor: "transparent",
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "row",
                }}
              >
                <Text
                  style={{
                    margin: 5,
                    color: "#1D6A89",
                    fontSize: 20,
                    fontFamily: "f_nxbold",
                  }}
                >
                  Device Expired
                </Text>
              </View>
              <View
                style={{
                  width: "100%",
                  backgroundColor: "#eee",
                  height: 1,
                  marginTop: 5,
                  marginBottom: 10,
                }}
              >
                <View></View>
              </View>
              <Text
                style={{
                  fontFamily: "f_nxlight",
                  fontSize: 18,
                  textAlign: "center",
                }}
              >
                Your selected device has been expired please select an other
                device
              </Text>
              <View
                flexDirection="row"
                style={{ justifyContent: "center", alignItems: "center" }}
              >
                <TouchableOpacity
                  style={{
                    marginTop: 20,
                    alignSelf: "center",
                    backgroundColor: "#e74c3c",
                    paddingLeft: 30,
                    paddingRight: 30,
                    paddingTop: 15,
                    paddingBottom: 15,
                    borderRadius: 5,
                  }}
                  onPress={() => {
                    this.props.navigation.replace("Login");
                    AsyncStorage.setItem("islogin", "0");
                    AsyncStorage.setItem("selected_device", "0");
                  }}
                >
                  <Text
                    style={{
                      textAlign: "center",
                      fontFamily: "f_nxlight",
                      color: "#fff",
                    }}
                  >
                    Logout
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    marginLeft: 20,
                    marginTop: 20,
                    alignSelf: "center",
                    backgroundColor: "#1D6A89",
                    paddingLeft: 30,
                    paddingRight: 30,
                    paddingTop: 15,
                    paddingBottom: 15,
                    borderRadius: 5,
                  }}
                  onPress={() => {
                    AsyncStorage.setItem("selected_device", null);
                    this.props.navigation.replace("VehicleSelect");
                  }}
                >
                  <Text
                    style={{
                      textAlign: "center",
                      fontFamily: "f_nxlight",
                      color: "#fff",
                    }}
                  >
                    Okay
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
        <View style={{ position: "absolute", top: 25, right: 0 }}></View>
      </GestureRecognizer>
    );
  }

  getStatus(data) {
    val = "unknown";

    isMoving = data.ignition && data.motion;

    isIdle = data.ignition && !data.motion;
    isParked = !data.ignition && !data.motion;

    if (isMoving) {
      val = "Moving";
    }

    if (isIdle) {
      val = "Idle";
    }

    if (isParked) {
      val = "Parked";
    }

    return val;
  }

  msToTime(duration) {
    // var milliseconds = parseInt((duration%1000)/100)
    var seconds = parseInt((duration / 1000) % 60),
      minutes = parseInt((duration / (1000 * 60)) % 60),
      hours = parseInt((duration / (1000 * 60 * 60)) % 24);

    return hours != "0"
      ? hours + "hr "
      : "" + minutes != "0"
        ? minutes + "min "
        : "" + seconds != "0"
          ? seconds + "sec "
          : "";
  }
  getAddress(ref, lat, lng) {
    // url = "https://api.opencagedata.com/geocode/v1/json?q=" + latlng + "&key=d17716d451e74082944c571c276a5804"
    const url =
      "https://maps.googleapis.com/maps/api/geocode/json?latlng=" +
      lat +
      "," +
      lng +
      "&key=AIzaSyApKsWmzTd9S-oZEhMTQ_k5s7TsUNxCVWo";
    console.log(url);

    Axios.get(url, {
      timeout: 10000,
    })
      .then((response) => {
        if (response.data.results && response.data.results.length > 0) {
          const address = response.data.results[0].formatted_address;
          ref.setState({ address });
        } else {
          ref.setState({ address: "No Address Found" });
        }

        // old Code
        // if (response.data.results.length > 0) {
        //   address = response.data.results[0].formatted
        //   ref.setState({ address })
        //   // alert(address)
        // } else {
        //   ref.setState({ address: 'No Address Found' })
        //   // alert(address)
        // }

        ref.fit(ref);
      })
      .catch(function (error) {
        console.log("getAddress Error: ", error);
      });
  }

  getShareLink(ref, device, timing_index, time_title) {
    this.setState({ sharing_prog: true });
    ((url =
      "http://ournotify.com/administration/service.php?tab=share_live&vehicle_id=" +
      device.id +
      "&timing_index=" +
      timing_index),
      // console.log(url);
      (link =
        "Click here to see Live location of *" +
        device.name +
        "* for " +
        time_title +
        "\n"));
    Axios.get(url)
      .then(function (response) {
        // console.log(response);
        ref.setState({ sharing_prog: false });
        if (response.data.status == "1") {
          link += response.data.code;
          Share.share(
            {
              message: link,

              title: "Device Location",
            },
            {
              // Android only:
              dialogTitle: "Device Location",
              // iOS only:
              excludedActivityTypes: ["com.apple.UIKit.activity.PostToTwitter"],
            },
          );
        } else {
          alert("Something went wrong");
        }
      })
      .catch(function (error) {
        console.log("getShareLink Error: ", error);
      });
  }

  async registerForPushNotificationsAsync() {
    let token;

    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync("general_noti", {
        name: "notice",
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: "#FF231F7C",
      });
    }
    if (Device.isDevice) {
      const { status: existingStatus } =
        await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      if (finalStatus !== "granted") {
        console.log("Failed to get push token for push notification!");
        return;
      }

      try {
        const projectId =
          Constants?.expoConfig?.extra?.eas?.projectId ??
          Constants?.easConfig?.projectId;
        if (!projectId) {
          console.warn("EAS Project ID not found in Constants");
        }
        token = (
          await Notifications.getExpoPushTokenAsync({
            projectId: projectId,
          })
        ).data;
        console.log("Expo Token : " + token);

        // Alert the user so they can see both for verification
        // Alert.alert("Push Registration", `Expo Token: ${token}`, [
        //   { text: "OK" },
        // ]);

        // Store the Expo Push Token as the primary token for the backend (Option 1)
        AsyncStorage.setItem("usrToken", token);

        // Sync with server immediately if user is already logged in
        AsyncStorage.getItem("userdata").then((val) => {
          if (val != null) {
            let json = JSON.parse(val);
            this.UpdateDeviceId(json.id, token);
          }
        });
      } catch (e) {
        console.warn("Error getting push token:", e);
        Alert.alert("Registration Error", e.message);
      }
    } else {
      console.log("Must use physical device for Push Notifications");
    }
  }

  checkLogin = (ref, id, username, password) => {
    this.setState({ progressVisible: true });
    var myParams = "tab=login&username=" + username + "&password=" + password;
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url =
      "http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf";
    http.open("POST", url, true);
    http.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    http.onreadystatechange = function () {
      //Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {
        ref.setState({ progressVisible: false });
        let __res = http.response;
        if (
          typeof __res === "string" &&
          !__res.trim().startsWith("{") &&
          !__res.trim().startsWith("[")
        ) {
          let __start = __res.indexOf("{");
          let __end = __res.lastIndexOf("}");
          if (__start > -1 && __end > -1) {
            __res = __res.substring(__start, __end + 1);
          }
        }
        let ojson;
        try {
          ojson = JSON.parse(__res);
        } catch (e) {
          console.warn("JSON Parse Error in Home.js", e, http.response);
          return;
        }

        //  alert(http.response)
        if (ojson.status != 0) {
          AsyncStorage.getItem("usrToken").then((val) => {
            if (val != null) {
              ref.LogoutOutUser(ref, json.id, val);
            } else {
              ref.LogoutOutUser(ref, id, "");
            }
          });
        }
      }
    };
    http.send(myParams);
  };

  LogoutOutUser = (ref, userId, fcmToken) => {
    url =
      "http://ournotify.com/administration/service.php?tab=logout_user&user_id=" +
      userId +
      "&device_id=" +
      fcmToken;
    // console.log('update : ' + url)
    Axios.get(url, {
      headers: {
        "User-Agent": "Ournotify-App",
      },
      timeout: 10000,
    })
      .then(function (response) {
        AsyncStorage.setItem("islogin", "0");
        AsyncStorage.setItem("selected_device", "0");
        ref.props.navigation.replace("Login");

        // console.log('====== res Date1: ' + JSON.stringify(response.data));
      })
      .catch(function (error) {
        console.log("LogoutOutUser Error: ", error);
      });
  };
}
