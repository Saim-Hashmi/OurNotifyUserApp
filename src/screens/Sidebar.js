/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow
 */

import React, { Component } from "react";
import {
  Platform,
  View,
  Image,
  Linking,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import {
  Icon,
  Box,
  ScrollView,
  HStack,
  Text,
  Button,
  VStack,
  Pressable,
  Spacer,
  Toast,
  Center,
} from "native-base";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Constants from "expo-constants";
import AsyncStorage from "@react-native-async-storage/async-storage";
const width = Dimensions.get("window").width;
import * as Font from "expo-font";
import AutoHeightImage from "react-native-auto-height-image";
import Axios from "axios";
import api from "../utils/api";

export default class SideBar extends Component {
  // #1055A9
  static navigationOptions = {
    header: null,
  };

  constructor() {
    super();
    this.state = {
      fontLoaded: false,
      device: {},
      cardata: null,
      address: "loading...",
      lang: false,
    };
  }
  UNSAFE_componentWillMount() {
    AsyncStorage.getItem("language").then((val) => {
      if (val != null) {
        var parse = JSON.parse(val);
        this.setState({
          lang: parse,
        });
      }
    });
  }
  componentDidMount() {
    AsyncStorage.getItem("selected_device").then((val) => {
      json = JSON.parse(val);

      this.setState({ deviceId: json.id, device: json });
      // this.setState({})
      this.data(this, json.device_id);
      //  this.props.navigation.replace('Home')
    });
    Font.loadAsync({
      f_nxbold: require("../../assets/fonts/Nexa_bold.otf"),
      f_nxlight: require("../../assets/fonts/Nexa_Light.otf"),
      f_regular: require("../../assets/fonts/Cairo-Regular.ttf"),
    }).then(() => {
      this.setState({ fontLoaded: true });
    });
  }

  LogoutOutUser(userId, fcmToken) {
    url =
      "http://ournotify.com/administration/service.php?tab=logout_user&user_id=" +
      userId +
      "&device_id=" +
      fcmToken;
    console.log("update : " + url);
    Axios.get(url)
      .then(function (response) {
        console.log("====== res Date1: " + JSON.stringify(response.data));
      })
      .catch(function (error) {
        console.log(error);
      });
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
        console.log(http.response);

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
          console.warn("JSON Parse Error in Sidebar.js", e, http.response);
          return;
        }
        if (ojson.code == 0) {
          ref.setState({
            cardata: ojson.result,
          });

          lat = ojson.result.latitude;
          lng = ojson.result.longitude;
          ref.getAddress(ref, lat, lng);
        }
      }
    };
    http.send(myParams);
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
  _handleCall = () => {
    if (this.state.device.call_device == "1") {
      var phoneString = this.state.device.sim_no;
      console.log(phoneString);
      const url = `tel:${phoneString}`;

      Linking.canOpenURL(url).then((supported) => {
        if (supported) {
          return Linking.openURL(url).catch(() => null);
        }
      });
    } else {
      Toast.show({
        title: "Subscription required",
        description: "You have to upgrade your package to avail this service",
        status: "error",
        duration: 3000,
      });
    }
  };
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

        // old code
        // if (response.data.results.length > 0) {
        //   address = response.data.results[0].formatted
        //   ref.setState({ address })

        // } else {
        //   ref.setState({ address: 'No Address Found' })
        //   // alert(address)
        // }
      })
      .catch(function (error) {
        console.log(error);
      });
  }
  render() {
    let Value = this.state.lang;
    return (
      <Box safeArea flex={1} bg="#ffbe2f">
        <ScrollView showsVerticalScrollIndicator={false}>
          {this.state.fontLoaded && (
            <Box bg="#ffbe2f" flex={1}>
              {this.state.cardata && (
                <VStack>
                  <Box width="100%" position="relative" height={0}>
                    <AutoHeightImage
                      width={width * 0.83}
                      style={{
                        resizeMode: "contain",
                        position: "absolute",
                        // top: -10,
                      }}
                      source={require("../imgs/19.png")}
                    />

                    <AutoHeightImage
                      width={width * 0.83}
                      style={{
                        resizeMode: "contain",
                        position: "absolute",
                        // top: -10,
                      }}
                      source={require("../imgs/20.png")}
                    />
                  </Box>
                  <View style={{ flex: 1, flexDirection: "row" }}>
                    <Box mt={10} ml={-25} flex={1} mr={12}>
                      <HStack
                        alignItems="center"
                        bg="#ffeecc"
                        p={2}
                        ml={7}
                        mr={2}
                        rounded="lg"
                        position="relative"
                      >
                        <Image
                          style={{
                            resizeMode: "contain",
                            height: 20,
                            width: 20,
                            marginRight: 5,
                          }}
                          source={require("../imgs/ico_wave.png")}
                        />
                        <Text style={{ fontFamily: "f_nxlight" }}>
                          {this.getStatus(this.state.cardata.attributes)}
                        </Text>
                        <Spacer />
                        <Image
                          style={{
                            resizeMode: "contain",
                            height: 20,
                            width: 20,
                            marginLeft: 5,
                            marginRight: 5,
                          }}
                          source={require("../imgs/ico_speed.png")}
                        />
                        <Text style={{ fontFamily: "f_nxlight" }}>
                          {this.state.cardata.speed.toFixed(2)} km/h
                        </Text>
                        <Box
                          borderColor="#000"
                          rounded="lg"
                          borderWidth={2}
                          position="absolute"
                          top={1}
                          left={-1}
                          h="100%"
                          w="100%"
                          zIndex={-1}
                        />
                      </HStack>
                    </Box>
                    <Box position="absolute" right={5} top={10}>
                      <Image
                        style={{ resizeMode: "contain", width: 35, height: 35 }}
                        source={require("../imgs/1.png")}
                      />
                    </Box>
                  </View>

                  <Box mt={8}>
                    <Text
                      style={{
                        fontSize: 25,
                        marginLeft: 15,
                        color: "#eee",
                        fontFamily: "f_nxbold",
                        color: "#000",
                        position: "absolute",
                      }}
                    >
                      {this.state.device.name}
                    </Text>
                    <Text
                      style={{
                        fontSize: 25,
                        marginLeft: 15,
                        marginTop: -2,
                        color: "#eee",
                        fontFamily: "f_nxbold",
                      }}
                    >
                      {this.state.device.name}
                    </Text>
                  </Box>

                  {/* <Box mt={5} ml={-15} width={width * 0.65}>
                    <HStack
                      alignItems="center"
                      bg="#ffeecc"
                      p={2}
                      ml={7}
                      mr={7}
                      rounded="lg"
                      position="relative"
                    >
                      <Icon
                        as={MaterialIcons}
                        name="pin-drop"
                        size={5}
                        mr={1}
                      />
                      <Text
                        numberOfLines={1}
                        style={{
                          fontSize: 13,
                          marginLeft: 5,
                          fontFamily: "f_nxlight",
                        }}
                      >
                        {this.state.address.length > 25
                          ? this.state.address.substring(0, 25) + ".."
                          : this.state.address}
                      </Text>
                      <Box
                        borderColor="#000"
                        rounded="lg"
                        borderWidth={2}
                        position="absolute"
                        top={1}
                        left={-1}
                        h="100%"
                        w="103%"
                        zIndex={-1}
                      />
                    </HStack>
                  </Box> */}

                  <Box justifyContent="center" alignItems="center" mt={5}>
                    <AutoHeightImage
                      width={width / 1.5}
                      style={{ resizeMode: "contain" }}
                      source={{ uri: this.state.device.model_image + "_1.png" }}
                    />
                  </Box>
                </VStack>
              )}

              <VStack
                space={4}
                mt={10}
                ml={4}
                mr={4}
              >
                <Pressable
                  onPress={() => this.props.navigation.replace("VehicleSelect")}
                >
                  <HStack alignItems="center">
                    <Image
                      style={{ resizeMode: "contain", width: 25, height: 25 }}
                      source={require("../imgs/2.png")}
                    />
                    <Text
                      style={{
                        color: "#041B5D",
                        fontFamily: "f_nxlight",
                        fontSize: 17,
                        marginLeft: 4,
                      }}
                    >
                      {" "}
                      {api.print("SELECTDEVICES", Value)}
                    </Text>
                    <Spacer />
                    <Image
                      style={{ width: 15, height: 15, resizeMode: "contain" }}
                      source={require("../imgs/dotted_arrow.png")}
                    />
                  </HStack>
                </Pressable>

                <Pressable
                  onPress={() =>
                    this.props.navigation.navigate("ShowAllDevices")
                  }
                >
                  <HStack alignItems="center">
                    <Image
                      style={{ resizeMode: "contain", width: 25, height: 25 }}
                      source={require("../imgs/3.png")}
                    />
                    <Text
                      style={{
                        color: "#041B5D",
                        fontFamily: "f_nxlight",
                        fontSize: 17,
                        marginLeft: 4,
                      }}
                    >
                      {" "}
                      {api.print("SHOWALLDEVICES", Value)}
                    </Text>
                    <Spacer />
                    <Image
                      style={{ width: 15, height: 15, resizeMode: "contain" }}
                      source={require("../imgs/dotted_arrow.png")}
                    />
                  </HStack>
                </Pressable>

                <Pressable
                  onPress={() =>
                    this.props.navigation.navigate("Notifications")
                  }
                >
                  <HStack alignItems="center">
                    <Image
                      style={{ resizeMode: "contain", width: 25, height: 25 }}
                      source={require("../imgs/4.png")}
                    />
                    <Text
                      style={{
                        color: "#041B5D",
                        fontFamily: "f_nxlight",
                        fontSize: 17,
                        marginLeft: 4,
                      }}
                    >
                      {" "}
                      {api.print("NOTIFICATION", Value)}
                    </Text>
                    <Spacer />
                    <Image
                      style={{ width: 15, height: 15, resizeMode: "contain" }}
                      source={require("../imgs/dotted_arrow.png")}
                    />
                  </HStack>
                </Pressable>

                <Pressable
                  onPress={() => this.props.navigation.navigate("Setting")}
                >
                  <HStack alignItems="center">
                    <Image
                      style={{ resizeMode: "contain", width: 25, height: 25 }}
                      source={require("../imgs/6.png")}
                    />
                    <Text
                      style={{
                        color: "#041B5D",
                        fontFamily: "f_nxlight",
                        fontSize: 17,
                        marginLeft: 4,
                      }}
                    >
                      {" "}
                      {api.print("SETTINGS", Value)}
                    </Text>
                    <Spacer />
                    <Image
                      style={{ width: 15, height: 15, resizeMode: "contain" }}
                      source={require("../imgs/dotted_arrow.png")}
                    />
                  </HStack>
                </Pressable>

                <Pressable
                  onPress={() => this.props.navigation.navigate("ShowTicket")}
                >
                  <HStack alignItems="center">
                    <Image
                      style={{ resizeMode: "contain", width: 25, height: 25 }}
                      source={require("../imgs/7.png")}
                    />
                    <Text
                      style={{
                        color: "#041B5D",
                        fontFamily: "f_nxlight",
                        fontSize: 17,
                        marginLeft: 4,
                      }}
                    >
                      {api.print("CONTACTSUPPORT", Value)}
                    </Text>
                    <Spacer />
                    <Image
                      style={{ width: 15, height: 15, resizeMode: "contain" }}
                      source={require("../imgs/dotted_arrow.png")}
                    />
                  </HStack>
                </Pressable>

                {Platform.OS == "android" && (
                  <Pressable
                    onPress={() =>
                      this.props.navigation.navigate("AccountScreen")
                    }
                  >
                    <HStack alignItems="center">
                      <Image
                        style={{ resizeMode: "contain", width: 25, height: 25 }}
                        source={require("../imgs/ic_buysub.png")}
                      />
                      <Text
                        style={{
                          color: "#041B5D",
                          fontFamily: "f_nxlight",
                          fontSize: 17,
                          marginLeft: 4,
                        }}
                      >
                        {api.print("BUYSUBSCRIPTION", Value)}
                      </Text>
                      <Spacer />
                      <Image
                        style={{ width: 15, height: 15, resizeMode: "contain" }}
                        source={require("../imgs/dotted_arrow.png")}
                      />
                    </HStack>
                  </Pressable>
                )}

                <Pressable
                  onPress={() => {
                    this.setState({ lang: !this.state.lang });
                    AsyncStorage.setItem(
                      "language",
                      "" + JSON.stringify(!this.state.lang),
                    );
                    this.props.navigation.replace("HomeScreenRouter");
                  }}
                >
                  <HStack alignItems="center">
                    <Image
                      style={{
                        resizeMode: "contain",
                        width: 25,
                        height: 25,
                        tintColor: "#062c7d",
                      }}
                      source={require("../imgs/translate.png")}
                    />
                    <Text
                      style={{
                        color: "#041B5D",
                        fontFamily: "f_nxlight",
                        fontSize: 17,
                        marginLeft: 4,
                      }}
                    >
                      {api.print("LANGUAGE", Value)}
                    </Text>
                    <Spacer />
                    <Image
                      style={{ width: 15, height: 15, resizeMode: "contain" }}
                      source={require("../imgs/dotted_arrow.png")}
                    />
                  </HStack>
                </Pressable>
              </VStack>

              <AutoHeightImage
                width={width * 0.83}
                style={{ marginTop: 15 }}
                source={require("../imgs/9.png")}
              />

              <HStack space={4} justifyContent="center" mt={2}>
                <Pressable
                  onPress={() => {
                    if (this.state.device.engine == "1") {
                      this.props.navigation.navigate("EngineOnOff");
                    } else {
                      Toast.show({
                        title: "Subscription required",
                        description:
                          "You have to upgrade your package to avail this service",
                        status: "error",
                      });
                    }
                  }}
                >
                  <VStack alignItems="center">
                    <Image
                      style={{ resizeMode: "contain", width: 30, height: 30 }}
                      source={require("../imgs/8.png")}
                    />
                    <Text
                      style={{
                        fontSize: 8,
                        fontFamily: "f_nxlight",
                        textAlign: "center",
                      }}
                    >
                      {" "}
                      {api.print("EngineONOFF", Value)}
                    </Text>
                  </VStack>
                </Pressable>

                <Pressable
                  onPress={() => {
                    if (this.state.device.movement == "1") {
                      this.props.navigation.navigate("Movementalert");
                    } else {
                      Toast.show({
                        title: "Subscription required",
                        description:
                          "You have to upgrade your package to avail this service",
                        status: "error",
                      });
                    }
                  }}
                >
                  <VStack alignItems="center">
                    <Image
                      style={{ resizeMode: "contain", width: 50, height: 30 }}
                      source={require("../imgs/ico_movement.png")}
                    />
                    <Text
                      style={{
                        fontSize: 8,
                        fontFamily: "f_nxlight",
                        textAlign: "center",
                      }}
                    >
                      {api.print("MovementAlert", Value)}
                    </Text>
                  </VStack>
                </Pressable>

                <Pressable
                  onPress={() => {
                    if (this.state.device.speed == "1") {
                      this.props.navigation.navigate("Speed");
                    } else {
                      Toast.show({
                        title: "Subscription required",
                        description:
                          "You have to upgrade your package to avail this service",
                        status: "error",
                      });
                    }
                  }}
                >
                  <VStack alignItems="center">
                    <Image
                      style={{ resizeMode: "contain", width: 30, height: 30 }}
                      source={require("../imgs/11.png")}
                    />
                    <Text
                      style={{
                        fontSize: 8,
                        fontFamily: "f_nxlight",
                        textAlign: "center",
                      }}
                    >
                      {api.print("SpeedLimit", Value)}{" "}
                    </Text>
                  </VStack>
                </Pressable>
              </HStack>

              <HStack space={4} justifyContent="center" mt={4}>
                <Pressable onPress={this._handleCall}>
                  <VStack alignItems="center">
                    <Image
                      style={{ resizeMode: "contain", width: 25, height: 25 }}
                      source={require("../imgs/ico_phone_call.png")}
                    />
                    <Text
                      style={{
                        fontSize: 8,
                        fontFamily: "f_nxlight",
                        textAlign: "center",
                      }}
                    >
                      {api.print("CallToDevice", Value)}
                    </Text>
                  </VStack>
                </Pressable>

                <Pressable
                  onPress={() => {
                    this.props.navigation.navigate("ShowGeofencing");
                  }}
                >
                  <VStack alignItems="center">
                    <Image
                      style={{ resizeMode: "contain", width: 30, height: 30 }}
                      source={require("../imgs/13.png")}
                    />
                    <Text
                      style={{
                        fontSize: 8,
                        fontFamily: "f_nxlight",
                        textAlign: "center",
                      }}
                    >
                      {api.print("OnLocationAlert", Value)}
                    </Text>
                  </VStack>
                </Pressable>

                <Pressable
                  onPress={() =>
                    this.props.navigation.navigate("LocationHistory")
                  }
                >
                  <VStack alignItems="center">
                    <Image
                      style={{ resizeMode: "contain", width: 30, height: 30 }}
                      source={require("../imgs/ico_loc_history.png")}
                    />
                    <Text
                      style={{
                        fontSize: 8,
                        fontFamily: "f_nxlight",
                        textAlign: "center",
                      }}
                    >
                      {api.print("LocationHistory", Value)}
                    </Text>
                  </VStack>
                </Pressable>
              </HStack>

              <Box m={4} mt={6}>
                <Button
                  onPress={() => {
                    AsyncStorage.getItem("userdata").then((val) => {
                      json = JSON.parse(val);
                      AsyncStorage.getItem("usrToken").then((token) => {
                        this.LogoutOutUser(json.id, token || "");
                      });
                    });
                    this.props.navigation.replace("Login");
                    AsyncStorage.setItem("islogin", "0");
                    AsyncStorage.setItem("selected_device", "0");
                  }}
                  bg="#ffbe2f"
                  borderColor="#000"
                  borderWidth={1}
                  rounded="sm"
                >
                  <Text style={{ fontFamily: "f_nxlight", fontSize: 18 }}>
                    {api.print("LOGOUT", Value)}
                  </Text>
                </Button>
              </Box>

              <Center mb={4}>
                <Text style={{ color: "#062c7d", fontSize: 12 }}>
                  Powered By:
                  <Text
                    style={{
                      color: "#062c7d",
                      fontFamily: "f_nxbold",
                      fontSize: 12,
                    }}
                  >
                    {" "}
                    MediaDoctorz Pvt. Ltd.
                  </Text>
                </Text>
              </Center>
            </Box>
          )}
        </ScrollView>
      </Box>
    );
  }
}
