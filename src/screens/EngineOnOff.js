import React, { Component } from "react";
import {
  Platform,
  Linking,
  View,
  Image,
  StatusBar,
  Dimensions,
  TouchableOpacity,
  Alert,
} from "react-native";
import NetInfo from "@react-native-community/netinfo";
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
  Text,
} from "native-base";
import AsyncStorage from "@react-native-async-storage/async-storage";
const width = Dimensions.get("window").width;
import AutoHeightImage from "react-native-auto-height-image";
import { ProgressDialog } from "react-native-simple-dialogs";
import { Dialog } from "react-native-simple-dialogs";
import api from "../utils/api";
import * as Font from "expo-font";
import Ionicons from "@expo/vector-icons/Ionicons";
export default class EngineOnOff extends Component {
  // #1055A9
  static navigationOptions = {
    header: null,
  };

  constructor() {
    super();
    this.state = {
      isstoped: false,
      deviceId: "0",
      engineDialog: false,
      device: {},
      userId: "",
      pin: "",
      lang: null,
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
    Font.loadAsync({
      f_bold: require("../../assets/fonts/Cairo-Bold.ttf"),
      f_regular: require("../../assets/fonts/Cairo-Regular.ttf"),
      f_light: require("../../assets/fonts/Cairo-Light.ttf"),
    }).then(() => {
      this.setState({ fontLoaded: true });
    });
    AsyncStorage.getItem("isstoped").then((value) => {
      if (value == "1") {
        this.setState({ isstoped: true });
      } else {
        this.setState({ isstoped: false });
      }
    });

    AsyncStorage.getItem("selected_device").then((val) => {
      const json = JSON.parse(val);
      // alert(val)
      this.setState({ deviceId: json.device_id, device: json });

      //  this.props.navigation.replace('Home')
    });

    AsyncStorage.getItem("userdata").then((val) => {
      const json = JSON.parse(val);
      this.setState({ user_id: json.id });
    });
  }
  render() {
    let Value = this.state.lang;
    return (
      <Box flex={1}>
        <Box flex={1} bg="#052a7a">
          <Dialog
            visible={this.state.engineDialog}
            onTouchOutside={() => this.setState({ engineDialog: false })}
          >
            <View>
              <Text
                style={{
                  fontFamily: "f_regular",
                  fontSize: 20,
                  color: "#c0392b",
                }}
              >
                {api.print("DoitonyourResponsibility", Value)}
              </Text>
              <Text
                style={{
                  fontFamily: "f_light",
                  fontSize: 14,
                  textAlign: "justify",
                }}
              >
                {api.print("Beresponsible", Value)}
              </Text>
              <Text style={{ fontFamily: "f_regular", fontSize: 20 }}>
                {api.print("EnterPinCode", Value)}
              </Text>

              <Box borderBottomWidth={1} borderBottomColor="gray.300" mt={3}>
                <Input
                  onChangeText={(pin) => this.setState({ pin })}
                  style={{
                    fontFamily: "f_light",
                    fontSize: 28,
                    textAlign: "center",
                  }}
                  keyboardType="number-pad"
                  variant="unstyled"
                  placeholder="PIN"
                />
              </Box>
              <View
                flexDirection="row"
                style={{ alignSelf: "flex-end", padding: 3 }}
              >
                <Button
                  bordered
                  info
                  onPress={() => {
                    this.setState({ engineDialog: false });
                  }}
                >
                  <Text>{api.print("Cancel", Value)}</Text>
                </Button>
                <Button
                  bordered
                  danger
                  style={{ marginLeft: 4 }}
                  onPress={() => {
                    const pin = this.state.pin;
                    if (pin == "") {
                      Toast.show({
                        title: "Enter Pin Code",
                        status: "danger",
                        duration: 3000,
                      });
                      this.setState({ engineDialog: false });
                    } else if (pin.length < 4) {
                      // alert("Please Enter Valid Pin Code")
                      Toast.show({
                        title: "Please Enter Valid Pin Code",
                        status: "danger",
                        duration: 3000,
                      });
                      this.setState({ engineDialog: false });
                    } else {
                      this.deviceOnOff(this, this.state.deviceId, "0", pin);
                      this.setState({ engineDialog: false });
                    }
                  }}
                >
                  <Text>{api.print("IUnderstand", Value)}</Text>
                </Button>
              </View>
            </View>
          </Dialog>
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

          <View style={{ alignItems: "center", marginBottom: 20 }}>
            <AutoHeightImage
              width={width - 200}
              style={{ resizeMode: "contain", marginTop: 35 }}
              source={require("../imgs/ournotify_ovl.png")}
            ></AutoHeightImage>
          </View>
          <Button
            variant="unstyled"
            onPress={() => {
              this.props.navigation.goBack();
            }}
            style={{ position: "absolute", marginTop: 35 }}
          >
            <Icon as={Ionicons} name="arrow-back" color="white" />
          </Button>
          {this.state.fontLoaded && (
            <ScrollView flex={1} bg="#181818" pb={20}>
              {/* <TouchableOpacity onPress={()=>{
            if(this.state.isstoped){
             
              AsyncStorage.setItem("isstoped","0")
              this.setState({isstoped:false})
            }else{
              AsyncStorage.setItem("isstoped","1")
              this.setState({isstoped:true})
            
            }
          
            
      }}> */}
              <View
                style={{
                  width: "100%",
                  justifyContent: "center",
                  alignItem: "center",
                  marginTop: 30,
                }}
              >
                <TouchableOpacity
                  onPress={() => {
                    if (this.state.isstoped) {
                      this.deviceOnOff(this, this.state.deviceId, "1", "");
                      //  this.setState({isstoped:false})
                    } else {
                      this.setState({ engineDialog: true });
                      // this.deviceOnOff(this, this.state.deviceId, "0")
                      // AsyncStorage.setItem("isstoped","0")
                      //

                      // AsyncStorage.setItem("isstoped","1")
                    }
                  }}
                >
                  <Box
                    w={220}
                    h={220}
                    borderColor="#000"
                    borderWidth={20}
                    rounded="full"
                    justifyContent="center"
                    alignSelf="center"
                  >
                    {this.state.progressVisible ? (
                      <Spinner />
                    ) : (
                      <Box>
                        <Text
                          style={{
                            textAlign: "center",
                            color: "#fff",
                            fontSize: 25,
                            fontFamily: "f_nxlight",
                          }}
                        >
                          {this.state.isstoped
                            ? api.print("Start", Value)
                            : api.print("Stop", Value)}
                        </Text>
                        <Text
                          style={{
                            textAlign: "center",
                            color: "#fff",
                            fontSize: 12,
                            fontFamily: "f_nxlight",
                          }}
                        >
                          {api.print("ENGINE", Value)}
                        </Text>
                      </Box>
                    )}
                  </Box>
                </TouchableOpacity>
              </View>
            </ScrollView>
          )}
          <Box
            justifyContent="center"
            alignItems="center"
            bottom={0}
            position="absolute"
            width="100%"
          >
            <Image
              source={
                this.state.isstoped
                  ? require("../imgs/lock_off.png")
                  : require("../imgs/lock_on.png")
              }
              style={{
                width: 40,
                height: 40,
                resizeMode: "contain",
                position: "absolute",
                top: 30,
              }}
            />
            <AutoHeightImage source={require("../imgs/32.png")} width={200} />
          </Box>
        </Box>
      </Box>
    );
  }
  // {   }
  openUrl(url) {
    return Linking.openURL(url);
  }
  openSmsUrl(phone, body) {
    return this.openUrl(`sms:${phone}${this.getSMSDivider()}body=${body}`);
  }
  getSMSDivider() {
    return Platform.OS === "ios" ? "&" : "?";
  }
  deviceOnOff(ref, deviceId, action, pin) {
    let comand = "";
    if (action == "1") {
      comand = "engineResume";
    } else {
      comand = "engineStop";
    }

    NetInfo.fetch().then((connectionInfo) => {
      if (connectionInfo.type == "none") {
        this.openSmsUrl(
          this.state.device.sim_no,
          action == "0" ? "222#" : "333#",
        );
      } else {
        this.setState({ progressVisible: true });

        var myParams =
          "tab=engine&deviceId=" +
          deviceId +
          "&action=" +
          comand +
          "&pin=" +
          pin +
          "&user_id=" +
          ref.state.user_id;
        console.log(myParams);
        var http = new XMLHttpRequest();
        var url =
          "http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf";
        http.open("POST", url, true);
        http.setRequestHeader(
          "Content-type",
          "application/x-www-form-urlencoded",
        );
        http.onreadystatechange = function () {
          //Call a function when the state changes.

          if (http.readyState == 4 && http.status == 200) {
            let __res = http.response;
            // console.log("response", __res);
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
              Alert.alert("Success", ojson.msg);
            } catch (e) {
              console.warn(
                "JSON Parse Error in EngineOnOff.js",
                e,
                http.response,
              );
              return;
            }
            ref.setState({ progressVisible: false });

            //  alert(http.response+"action:"+action)
            if (ojson.status) {
              if (action == "1") {
                AsyncStorage.setItem("isstoped", "0");
                ref.setState({ isstoped: false });
              } else if (action == "0") {
                AsyncStorage.setItem("isstoped", "1");
                ref.setState({ isstoped: true });
              }
            } else {
              // alert(ojson.msg)
              Toast.show({ title: ojson.msg, duration: 3000, status: "error" });
            }

            // if(ojson.status==0){

            // }
          }
        };
        http.send(myParams);
      }
    });
  }
}
