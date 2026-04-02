import React, { Component } from "react";
import {
  Platform,
  StyleSheet,
  Text,
  View,
  Image,
  StatusBar,
  Dimensions,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
} from "react-native";
import {
  Icon,
  Input,
  ScrollView,
  Button,
  Box,
  List,
  HStack,
  VStack,
  Center,
  Heading,
  TextArea,
  Spacer,
  Toast,
} from "native-base";
import Ionicons from "@expo/vector-icons/Ionicons";
import * as Font from "expo-font";
import AutoHeightImage from "react-native-auto-height-image";
import AsyncStorage from "@react-native-async-storage/async-storage";
import api from "../utils/api";
const width = Dimensions.get("window").width;

export default class ContactUs extends Component {
  // #1055A9
  static navigationOptions = {
    header: null,
  };

  constructor() {
    super();
    this.state = {
      dialogVisible: false,
      subject: "",
      problemDetail: "",
      userId: "",
      fontLoaded: false,
      name: "",
      phone: "",
      lang: null,
    };
  }
  UNSAFE_componentWillMount() {
    AsyncStorage.getItem("language").then((val) => {
      if (val != null) {
        const parse = JSON.parse(val);
        this.setState({
          lang: parse,
        });
      }
    });
  }
  componentDidMount() {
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
  render() {
    let Value = this.state.lang;
    if (!this.state.fontLoaded) return <View />;

    return (
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        enabled
      >
        <Box flex={1}>
          <Box flex={1} bg="#052a7a">
            <Box alignItems="center" mb={5} bg="#063085" pb={3}>
              <AutoHeightImage
                width={width - 200}
                style={{ resizeMode: "contain", marginTop: 35 }}
                source={require("../imgs/ournotify_ovl.png")}
              ></AutoHeightImage>
            </Box>

            <ScrollView flex={1}>
              <Box>
                <Text
                  style={{
                    color: "#fff",
                    fontFamily: "f_nxbold",
                    fontSize: 22,
                    marginLeft: 10,
                    color: "#f8981d",
                    paddingRight: Value ? 10 : 0,
                  }}
                >
                  {" "}
                  {api.print("ContactUs", Value)}
                </Text>
                <Box
                  bg="#fff"
                  w="45%"
                  h={0.5}
                  mt={3}
                  ml={10}
                  alignSelf={Value ? "flex-end" : "flex-start"}
                />

                <Text
                  style={{
                    color: "#f8981d",
                    fontFamily: "f_nxbold",
                    fontSize: 16,
                    marginLeft: 10,
                    marginTop: 20,
                    paddingRight: Value ? 10 : 0,
                  }}
                >
                  {api.print("RegionalOfficeHyderabad", Value)}
                </Text>
                <Text
                  style={{
                    color: "#fff",
                    fontFamily: "f_nxbold",
                    fontSize: 15,
                    marginLeft: 10,
                    marginTop: 2,
                    paddingRight: Value ? 10 : 0,
                  }}
                >
                  Hyderabad: Office: 03, First floor Salman Towers, Opposite
                  Royal Taj Hotel, Autobahn Road Hyderabad.{" "}
                </Text>

                <Text
                  style={{
                    color: "#fff",
                    fontFamily: "f_nxbold",
                    fontSize: 15,
                    marginLeft: 10,
                    marginTop: 10,
                    paddingRight: Value ? 10 : 0,
                  }}
                >
                  Office: 022-6112359, 022-3821369{"\n"}Cell: 0333-2636936 -
                  0336-3885425
                </Text>

                <Text
                  style={{
                    color: "#fff",
                    fontFamily: "f_nxbold",
                    fontSize: 15,
                    marginLeft: 10,
                    marginTop: 10,
                    color: "#f8981d",
                    paddingRight: Value ? 10 : 0,
                  }}
                >
                  Regional Office Quetta
                </Text>

                <Text
                  style={{
                    color: "#fff",
                    fontFamily: "f_nxbold",
                    fontSize: 15,
                    marginLeft: 10,
                    marginTop: 2,
                    paddingRight: Value ? 10 : 0,
                  }}
                >
                  A 24, Swiss Plaza, Jinnah Road, Quetta
                </Text>
                <Text
                  style={{
                    color: "#fff",
                    fontFamily: "f_nxbold",
                    fontSize: 15,
                    marginLeft: 10,
                    marginTop: 10,
                    paddingRight: Value ? 10 : 0,
                  }}
                >
                  Office: 081-2865677
                </Text>

                <Text
                  style={{
                    color: "#fff",
                    fontFamily: "f_nxbold",
                    fontSize: 15,
                    marginLeft: 10,
                    marginTop: 10,
                    color: "#f8981d",
                    paddingRight: Value ? 10 : 0,
                  }}
                >
                  {api.print("ContactUsof", Value)}
                </Text>

                <Text
                  style={{
                    color: "#fff",
                    fontFamily: "f_nxbold",
                    fontSize: 15,
                    marginLeft: 10,
                    marginTop: 2,
                    paddingRight: Value ? 10 : 0,
                  }}
                >
                  26C Building, 1st Floor, Zamzama Commercial, DHA Phase 5, Lane 6,
                  Karachi
                </Text>

                <Text
                  style={{
                    color: "#fff",
                    fontFamily: "f_nxbold",
                    fontSize: 15,
                    marginLeft: 10,
                    marginTop: 10,
                    paddingRight: Value ? 10 : 0,
                  }}
                >
                  Cell: 0333-2636936
                </Text>

                <Text
                  style={{
                    color: "#fff",
                    fontFamily: "f_nxbold",
                    fontSize: 15,
                    marginLeft: 10,
                    marginTop: 10,
                    color: "#f8981d",
                    paddingRight: Value ? 10 : 0,
                  }}
                >
                  {api.print("HelpLine", Value)}
                </Text>

                <Text
                  style={{
                    color: "#fff",
                    fontFamily: "f_nxbold",
                    fontSize: 15,
                    marginLeft: 10,
                    marginTop: 2,
                    paddingRight: Value ? 10 : 0,
                  }}
                >
                  0344-8333323{"\n"}0333-18777789{"\n"}0333-2636936
                </Text>

                <Text
                  style={{
                    color: "#f8981d",
                    fontFamily: "f_nxbold",
                    fontSize: 15,
                    marginLeft: 10,
                    marginTop: 10,
                    paddingRight: Value ? 10 : 0,
                  }}
                >
                  Support
                </Text>

                <Text
                  style={{
                    color: "#fff",
                    fontFamily: "f_nxbold",
                    fontSize: 15,
                    marginLeft: 10,
                    marginTop: 2,
                    paddingRight: Value ? 10 : 0,
                  }}
                >
                  0335-0002875{"\n"}0335-0002873{"\n"}0335-0002871
                </Text>

                <Text
                  style={{
                    color: "#f8981d",
                    fontFamily: "f_nxbold",
                    fontSize: 15,
                    marginLeft: 10,
                    marginTop: 10,
                    paddingRight: Value ? 10 : 0,
                  }}
                >
                  Email
                </Text>

                <Text
                  style={{
                    color: "#fff",
                    fontFamily: "f_nxbold",
                    fontSize: 15,
                    marginLeft: 10,
                    marginTop: 0,
                    paddingRight: Value ? 10 : 0,
                  }}
                >
                  contact@ournotify.com{"\n"}support@ournotify.com{"\n"}
                  sales@ournotify.com
                </Text>
              </Box>

              <Box mt={8}>
                <Text
                  style={{
                    color: "#fff",
                    fontFamily: "f_nxbold",
                    fontSize: 15,
                    marginLeft: 10,
                    marginTop: 10,
                    color: "#f8981d",
                    paddingRight: Value ? 10 : 0,
                  }}
                >
                  {api.print("SendUsMessage", Value)}
                </Text>
              </Box>
              <VStack space={4} px={3} mt={5}>
                <Box borderBottomWidth={1} borderBottomColor="gray.400">
                  <Input
                    placeholderTextColor="#fff"
                    variant="unstyled"
                    style={{
                      color: "#fff",
                      fontFamily: "f_nxlight",
                      fontSize: 15,
                    }}
                    placeholder={api.print("FullName", Value)}
                    onChangeText={(name) => this.setState({ name })}
                  />
                </Box>

                <Box borderBottomWidth={1} borderBottomColor="gray.400">
                  <Input
                    placeholderTextColor="#fff"
                    variant="unstyled"
                    style={{
                      color: "#fff",
                      fontFamily: "f_nxlight",
                      fontSize: 15,
                    }}
                    placeholder={api.print("PhoneNumber", Value)}
                    keyboardType="phone-pad"
                    onChangeText={(phone) => this.setState({ phone })}
                  />
                </Box>

                <Box borderBottomWidth={1} borderBottomColor="gray.400">
                  <Input
                    placeholderTextColor="#fff"
                    variant="unstyled"
                    style={{
                      color: "#fff",
                      fontFamily: "f_nxlight",
                      fontSize: 15,
                    }}
                    placeholder={api.print("Subject", Value)}
                    onChangeText={(subject) => this.setState({ subject })}
                  />
                </Box>

                <Box borderBottomWidth={1} borderBottomColor="gray.400">
                  <TextArea
                    placeholderTextColor="#fff"
                    totalLines={5}
                    variant="unstyled"
                    style={{
                      color: "#fff",
                      fontFamily: "f_nxlight",
                      flex: 1,
                      marginTop: 10,
                      fontSize: 15,
                    }}
                    placeholder={api.print("ProblemDetails", Value)}
                    onChangeText={(problemDetail) =>
                      this.setState({ problemDetail })
                    }
                  />
                </Box>

                <Button
                  onPress={() => {
                    if (!this.state.progressVisible) {
                      this.submitTicket(
                        this,
                        this.state.name,
                        this.state.phone,
                        this.state.subject,
                        this.state.problemDetail,
                      );
                    }
                  }}
                  bg="#f1c40f"
                  rounded="md"
                  mt={5}
                  mb={10}
                >
                  {!this.state.progressVisible ? (
                    <Text style={{ fontFamily: "f_nxbold", color: "#000" }}>
                      {" "}
                      {api.print("Submit", Value)}{" "}
                    </Text>
                  ) : (
                    <ActivityIndicator color="black" />
                  )}
                </Button>
              </VStack>
            </ScrollView>
            <Button
              variant="unstyled"
              onPress={() => {
                this.props.navigation.goBack();
              }}
              style={{ position: "absolute", top: 35, left: 5 }}
            >
              <Icon as={Ionicons} name="arrow-back" color="white" />
            </Button>
          </Box>
        </Box>
      </KeyboardAvoidingView>
    );
  }

  submitTicket(ref, name, phone, subject, problem) {
    if (name == "") {
      alert("Name is empty");
      return;
    }
    if (phone == "") {
      alert("Phone Number is empty");
      return;
    }
    if (subject == "") {
      alert("Subject is empty");
      return;
    }
    if (problem == "") {
      alert("Problem is empty");
      return;
    }
    this.setState({ progressVisible: true });
    const myParams =
      "tab=support&subject=" +
      subject +
      "&details=" +
      problem +
      "&name=" +
      name +
      "&phone=" +
      phone;
    console.log(myParams);
    const http = new XMLHttpRequest();
    const url =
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
          console.warn("JSON Parse Error in ContactUs.js", e, http.response);
          return;
        }

        //alert(ojson.msg)

        if (ojson.status == 1) {
          alert("Request Submited Successfully");
          ref.props.navigation.goBack();
        }
      }
    };
    http.send(myParams);
  }
}
