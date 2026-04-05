import React from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  Dimensions,
  TextInput,
} from "react-native";
import AutoHeightImage from "react-native-auto-height-image";
import {
  Icon,
  Input,
  ScrollView,
  Button,
  Box,
  Center,
  VStack,
  HStack,
  Container,
  Progress,
} from "native-base";
import Ionicons from "@expo/vector-icons/Ionicons";
import { ProgressDialog } from "react-native-simple-dialogs";
import * as Font from "expo-font";
import Axios from "axios";
import api from "../utils/api";
import AsyncStorage from "@react-native-async-storage/async-storage";

const width = Dimensions.get("window").width;

export default class ForgetPassword extends React.Component {
  constructor() {
    super();
    this.state = {
      username: "",
      lang: null,

      progressVisible: false,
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
  forgetPass(ref, username, Value) {
    if (username == "") {
      alert(api.print("Phonenumberisempty", Value));
      return;
    }

    this.setState({ progressVisible: true });

    Axios.get(
      "http://ournotify.com/administration/service.php?tab=forget_password&phone=" +
        username,
    ).then((res) => {
      // alert(JSON.stringify(res))
      const json = res.data;
      ref.setState({ progressVisible: false });
      if (json.status == 0) {
        alert(json.msg);
        ref.props.navigation.goBack();
      }
      if (json.status == 1) {
        alert(json.msg);
      }
    });

    // var myParams = 'tab=forget_password&phone=' + ;
    // console.log(myParams);
    // var http = new XMLHttpRequest();
    // var url = 'http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf';
    // http.open('POST', url, true);
    // http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
    // http.onreadystatechange = function () {//Call a function when the state changes.

    //   if (http.readyState == 4 && http.status == 200) {

    //     ref.setState({ progressVisible: false })
    //     var ojson = JSON.parse(http.response)
    //     if (ojson.status == 0) {

    //       alert(ojson.msg)
    //       ref.props.navigation.goBack()

    //     }

    //   }
    //   http.send(myParams)

    // }
  }

  render() {
    let Value = this.state.lang;
    return (
      <Box safeArea flex={1} bg="#052a7a">
        <ProgressDialog
          visible={this.state.progressVisible}
          title="Processing"
          message="Please, wait..."
        />
        <Image
          style={{ position: "absolute", top: 0, bottom: 0, left: 0, right: 0 }}
          source={require("../imgs/blue_grad.png")}
        ></Image>

        <AutoHeightImage
          width={width - 150}
          style={{ resizeMode: "contain", marginTop: 50, alignSelf: "center" }}
          source={require("../imgs/full_app_icon.png")}
        ></AutoHeightImage>

        <ScrollView flex={1} px={5}>
          <View style={{ marginLeft: 20, marginRight: 20, marginTop: 40 }}>
            <Text
              style={{
                paddingLeft: 10,
                paddingRight: 10,
                color: "#fff",
                fontFamily: "f_nxlight",
                textAlign: "center",
              }}
            >
              {api.print("Enteryourregistered", Value)}
            </Text>
            <Box
              mt={5}
              p={3}
              bg="#ffeecc"
              rounded="md"
              borderTopWidth={2}
              borderColor="black"
            >
              <HStack space={2} alignItems="center">
                <Icon as={Ionicons} name="person" color="black" />
                <Input
                  onChangeText={(username) => this.setState({ username })}
                  style={{ fontFamily: "f_nxlight" }}
                  keyboardType="phone-pad"
                  variant="unstyled"
                  placeholder={api.print("PhoneNumber", Value)}
                  flex={1}
                />
              </HStack>
            </Box>
          </View>

          <Button
            bg="transparent"
            borderColor="#7a8eba"
            borderWidth={1}
            rounded="md"
            mt={8}
            onPress={() => this.forgetPass(this, this.state.username, Value)}
          >
            <Text style={{ color: "#fff", fontFamily: "f_nxbold" }}>
              {" "}
              {api.print("SUBMITREQUEST", Value)}
            </Text>
          </Button>
        </ScrollView>
        <AutoHeightImage
          width={width}
          source={require("../imgs/bottom_vector.png")}
        ></AutoHeightImage>

        <Button
          variant="unstyled"
          style={{ position: "absolute", top: 20, left: 10 }}
          onPress={() => this.props.navigation.goBack()}
        >
          <Icon as={Ionicons} name="arrow-back" color="white" />
        </Button>
      </Box>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
});
