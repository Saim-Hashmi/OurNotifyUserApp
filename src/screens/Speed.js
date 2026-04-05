import React, { Component } from "react";
import {
  Keyboard,
  Text,
  View,
  Image,
  Dimensions,
  TouchableOpacity,
  Platform,
} from "react-native";
import {
  Icon,
  Input,
  ScrollView,
  Button,
  Box,
  List,
  Spinner,
  Toast,
  HStack,
  VStack,
  Center,
  Heading,
} from "native-base";
import Ionicons from "@expo/vector-icons/Ionicons";
import api from "../utils/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
const width = Dimensions.get("window").width;
import AutoHeightImage from "react-native-auto-height-image";
import { ProgressDialog } from "react-native-simple-dialogs";
import { TextInput } from "react-native-gesture-handler";
import { KeyboardAvoidingView } from "react-native";

export default class Speed extends Component {
  // #1055A9
  static navigationOptions = {
    header: null,
  };

  constructor() {
    super();
    this.state = {
      progressVisible: false,
      speedLimit: 0,
      speed: 0,
      fields: null,
      lang: null,
      pastSpeed: 0,
    };
  }

  setPastSpeed() {
    AsyncStorage.getItem("ps").then((speed) => {
      if (speed != null) {
        var ps = JSON.parse(speed);
        this.setState({ pastSpeed: ps });
      } else {
        this.setState({ pastSpeed: 0 });
      }
    });
  }

  UNSAFE_componentWillMount() {
    this.setPastSpeed();

    AsyncStorage.getItem("language").then((val) => {
      if (val != null) {
        var parse = JSON.parse(val);
        this.setState({
          lang: parse,
        });
      }
    });

    AsyncStorage.getItem("selected_device").then((val) => {
      const json = JSON.parse(val);

      this.setState({ deviceId: json.device_id });
      this.getDeviceData(this, json.device_id);
      this.data(this, json.device_id);
    });
  }
  render() {
    let Value = this.state.lang;

    let speedLimit = "0";
    if (this.state.fields != null)
      if (this.state.fields.attributes != null)
        if (this.state.fields.attributes.speedLimit != null)
          speedLimit = this.state.fields.attributes.speedLimit;
    // console.log(JSON.stringify(this.state.fields));

    return (
      <Box flex={1}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          enabled
        >
          <Box flex={1} bg="#181818">
            <ProgressDialog
              visible={this.state.progressVisible}
              title="Checking..."
              message="Please, wait..."
            />
            <Image
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: 0,
                right: 0,
              }}
              source={require("../imgs/blue_grad.png")}
            ></Image>

            <Box alignItems="center" mb={5}>
              <AutoHeightImage
                width={width - 200}
                style={{ resizeMode: "contain", marginTop: 35 }}
                source={require("../imgs/ournotify_ovl.png")}
              ></AutoHeightImage>
            </Box>
            <Button
              variant="unstyled"
              onPress={() => {
                this.props.navigation.goBack();
              }}
              style={{ position: "absolute", marginTop: 35 }}
            >
              <Icon as={Ionicons} name="arrow-back" color="white" />
            </Button>

            <ScrollView flex={1} bg="#181818">
              <Box flex={1}>
                <Center>
                  <AutoHeightImage
                    source={require("../imgs/speedometer.png")}
                    width={width - 40}
                  />
                  <HStack
                    space={2}
                    position="absolute"
                    bottom={40}
                    alignItems="flex-end"
                  >
                    <Text
                      style={{
                        color: "#fff",
                        fontFamily: "f_bold",
                        fontSize: 50,
                      }}
                    >
                      {parseFloat(this.state.speed).toFixed(1)}
                    </Text>
                    <Text
                      style={{
                        fontFamily: "f_regular",
                        fontSize: 12,
                        color: "#fea618",
                        marginBottom: 12,
                      }}
                    >
                      KM/H
                    </Text>
                  </HStack>
                </Center>

                <HStack space={3} px={5} mt={5}>
                  <Box flex={1}>
                    <Box
                      borderTopColor="#fea618"
                      borderTopWidth={5}
                      mr={2}
                      mb={1}
                    />
                    <Text
                      style={{
                        color: "#fff",
                        fontFamily: "f_bold",
                        fontSize: 17,
                      }}
                    >
                      {parseFloat(this.state.speed).toFixed(2)} KM/H
                    </Text>
                    <Text
                      style={{
                        color: "#5a5a5a",
                        fontFamily: "f_bold",
                        fontSize: 13,
                        lineHeight: 16,
                      }}
                    >
                      {api.print("CurrentSpeedOfVehicle", Value)}
                    </Text>
                  </Box>

                  <Box flex={1}>
                    <Box
                      borderTopColor="#fea618"
                      borderTopWidth={5}
                      mr={2}
                      mb={1}
                    />
                    <Text
                      style={{
                        color: "#fff",
                        fontFamily: "f_bold",
                        fontSize: 17,
                      }}
                    >
                      {parseFloat(speedLimit).toFixed(2)} KM/H
                    </Text>
                    <Text
                      style={{
                        color: "#5a5a5a",
                        fontFamily: "f_bold",
                        fontSize: 13,
                        lineHeight: 16,
                      }}
                    >
                      {api.print("CurrentSpeedAlert", Value)}
                    </Text>
                  </Box>

                  <Box flex={1}>
                    <Box
                      borderTopColor="#fea618"
                      borderTopWidth={5}
                      mr={2}
                      mb={1}
                    />
                    <Text
                      style={{
                        color: "#fff",
                        fontFamily: "f_bold",
                        fontSize: 17,
                      }}
                    >
                      {this.state.pastSpeed} KM/H
                    </Text>
                    <Text
                      style={{
                        color: "#5a5a5a",
                        fontFamily: "f_bold",
                        fontSize: 13,
                        lineHeight: 16,
                      }}
                    >
                      {api.print("PastSpeedAlert", Value)}
                    </Text>
                  </Box>
                </HStack>

                <HStack
                  bg="#fea618"
                  rounded="md"
                  mx={5}
                  mt={8}
                  p={2}
                  alignItems="center"
                >
                  <Box flex={1}>
                    <Text style={{ color: "#5a5a5a", fontFamily: "f_bold" }}>
                      {api.print("SetSpeedAlert", Value)}
                    </Text>
                    <HStack alignItems="center">
                      <TextInput
                        value={parseFloat(speedLimit).toFixed(0)}
                        onChangeText={(value) => {
                          value = value == "" ? "0" : value;
                          if (parseInt(value) <= 220) {
                            if (this.state.fields.attributes != null) {
                              this.state.fields.attributes.speedLimit = value;
                              var t = this.state.fields;
                              this.setState({ fields: t });
                            }
                          }
                        }}
                        keyboardType="numeric"
                        style={{
                          fontFamily: "f_bold",
                          fontSize: 30,
                          width: 60,
                        }}
                        placeholder="00"
                      />
                      <Text style={{ fontFamily: "f_bold", fontSize: 25 }}>
                        KMH
                      </Text>
                    </HStack>
                  </Box>

                  <Box px={3} borderLeftColor="#333" borderLeftWidth={1}>
                    <TouchableOpacity
                      onPress={() => {
                        Keyboard.dismiss();
                        this.updateDeviceData(
                          this,
                          this.state.deviceId,
                          speedLimit,
                        );
                      }}
                    >
                      <Icon
                        as={Ionicons}
                        name="checkmark"
                        size={10}
                        color="#333"
                      />
                    </TouchableOpacity>
                  </Box>
                </HStack>
              </Box>

              <Box
                borderTopWidth={2}
                borderColor="black"
                bg="#ffeecc"
                rounded="md"
                mx={5}
                mt={10}
                p={3}
              >
                <HStack alignItems="center">
                  <Text
                    numberOfLines={2}
                    style={{
                      fontSize: 13,
                      fontFamily: "f_regular",
                      lineHeight: 20,
                    }}
                  >
                    {api.print("TheSpeedScope", Value)}
                  </Text>
                </HStack>
              </Box>
            </ScrollView>
          </Box>
        </KeyboardAvoidingView>
      </Box>
    );
  }

  getDeviceData(ref, deviceId) {
    // deviceId='28'
    this.setState({ progressVisible: true });

    var myParams = "tab=get_device_data&deviceId=" + deviceId;
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url =
      "http://ournotify.com/traccar_service/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf";
    http.open("POST", url, true);

    http.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    http.onreadystatechange = function () {
      //Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {
        console.log(http.response);
        // alert(http.response)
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
          console.warn("JSON Parse Error in Speed.js", e, http.response);
          return;
        }
        ref.setState({ progressVisible: false });

        let speedLimit = 0;
        if (ojson.result.attributes.speedLimit != null) {
          speedLimit = ojson.result.attributes.speedLimit;
        }
        ref.setState({ speedLimit: speedLimit, fields: ojson.result });
      }
    };
    http.send(myParams);
  }

  data(ref, deviceId) {
    // deviceId='28'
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
          console.warn("JSON Parse Error in Speed.js", e, http.response);
          return;
        }
        if (ojson.code == 0) {
          ref.setState({
            speed: ojson.result.speed,
          });
        }
      }
    };
    http.send(myParams);
  }

  updateDeviceData(ref, deviceId, speedLimit) {
    // this.setState({progressVisible:true})
    const fields = this.state.fields;
    const f = {
      id: deviceId,
      attributes: fields.attributes,
      name: fields.name,
      uniqueId: fields.uniqueid,
      category: fields.category,
    };

    var myParams =
      "tab=traccar&url=ournotify.com:8082/api/devices/" +
      deviceId +
      "&fields=" +
      JSON.stringify(f);
    console.log(myParams);
    //  if(true) return
    var http = new XMLHttpRequest();
    var url =
      "http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf";
    http.open("POST", url, true);
    http.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    http.onreadystatechange = function () {
      //Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {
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
          console.warn("JSON Parse Error in Speed.js", e, http.response);
          return;
        }
        ref.setState({ progressVisible: false });
        AsyncStorage.getItem("cp").then((val) => {
          AsyncStorage.setItem("cp", JSON.stringify(speedLimit));

          if (val != null) {
            AsyncStorage.setItem("ps", val);
            const parseValue = JSON.parse(val);
            ref.setState({ pastSpeed: parseValue });
          }
        });

        // alert('Speed Alert Set Successfully')
        Toast.show({
          title: "Speed Alert Set Successfully",
          status: "success",
          duration: 3000,
        });

        //  speedLimit = 0
        //  if(ojson.result.attributes.speedLimit!=null){
        //   speedLimit = ojson.result.attributes.speedLimit
        //  }
        //  ref.setState({speedLimit:speedLimit,fields:ojson.result})
      }
    };
    http.send(myParams);
  }
}
