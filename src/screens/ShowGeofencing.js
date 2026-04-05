/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow
 */

import React, { Component } from "react";
import { View, Dimensions, Alert } from "react-native";
import {
  Icon,
  ScrollView,
  Button,
  Box,
  Fab,
  Text,
  HStack,
  VStack,
  Center,
  Pressable,
  Spacer,
} from "native-base";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ProgressDialog } from "react-native-simple-dialogs";
import AutoHeightImage from "react-native-auto-height-image";
import Ionicons from "@expo/vector-icons/Ionicons";

const width = Dimensions.get("window").width;
export default class ShowGeofencing extends Component {
  // #1055A9
  static navigationOptions = {
    header: null,
  };

  constructor() {
    super();
    this.state = {
      progressVisible: false,
      movement_on: false,
      notif: null,
      vehicleId: 0,
    };
  }

  componentDidMount() {
    AsyncStorage.getItem("userdata").then((val) => {
      const json = JSON.parse(val);
      this.setState({ userId: json.tid });
      this.getGeofencing(this, json.tid);
    });
  }
  render() {
    //  var data = 'POLYGON((25.375992991946944 68.33712581545115, 25.37833186858469 68.35834041237831, 25.35753848225482 68.3586998283863, 25.352989556260912 68.33353031426668))'

    // alert('ss')
    return (
      <Box safeArea flex={1} bg="#052a7a">
        <ProgressDialog
          visible={this.state.progressVisible}
          title="Progress Dialog"
          message="Please, wait..."
        />

        <Box
          flexDirection="row"
          justifyContent="space-between"
          alignItems="center"
          px={4}
          py={3}
          mb={5}
          bg="#063085"
        >
          <Button
            variant="unstyled"
            onPress={() => this.props.navigation.goBack()}
          >
            <Icon as={Ionicons} name="arrow-back" color="white" size="sm" />
          </Button>
          <AutoHeightImage
            width={width - 200}
            style={{ resizeMode: "contain" }}
            source={require("../imgs/ournotify_ovl.png")}
          ></AutoHeightImage>
          <Box w={10} />
        </Box>

        <ScrollView flex={1} bg="#fff">
          {this.state.notif != null && this.printItems(this.state.notif)}
        </ScrollView>

        <Fab
          renderInPortal={false}
          shadow={2}
          size="md"
          icon={<Icon as={Ionicons} name="add" color="white" size="md" />}
          onPress={() => {
            this.props.navigation.navigate("AddGeofnecing");
          }}
        />
      </Box>
    );
  }
  getGeofencing(ref, user_id) {
    this.setState({ progressVisible: true });

    var myParams = "tab=get_geofences&user_id=" + user_id;
    // console.log(myParams);
    var http = new XMLHttpRequest();
    var url =
      "http://ournotify.com/traccar_service/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf";
    http.open("POST", url, true);
    http.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    http.onreadystatechange = function () {
      //Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {
        // console.log(http.response);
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
          console.warn(
            "JSON Parse Error in ShowGeofencing.js",
            e,
            http.response,
          );
          return;
        }

        let notif = ojson.result;

        ref.setState({ notif });
      }
    };
    http.send(myParams);
  }
  deleteGeofence(ref, geofence_id) {
    this.setState({ progressVisible: true });

    var myParams = "tab=delete_geofenceing&geofence_id=" + geofence_id;
    // console.log(myParams);
    var http = new XMLHttpRequest();
    var url =
      "http://ournotify.com/traccar_service/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf";
    http.open("POST", url, true);
    http.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    http.onreadystatechange = function () {
      //Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {
        ref.getGeofencing(ref, ref.state.userId);
      }
    };
    http.send(myParams);
  }
  printItems(list, ref) {
    if (list.length < 1) {
      return (
        <Center flex={1} mt={10}>
          <Text>No geofencing added yet</Text>
        </Center>
      );
    }

    return list.map((item, i) => {
      return (
        <Box key={i} borderBottomWidth={1} borderColor="gray.200">
          <Pressable
            onPress={() => {
              this.props.navigation.navigate("ShowGeofenceOnMap", {
                item: JSON.stringify(item),
              });
            }}
          >
            <HStack alignItems="center" p={4} space={3}>
              <Icon as={Ionicons} name="navigate" size="sm" color="gray.500" />
              <VStack flex={1}>
                <HStack space={1}>
                  <Text
                    style={{
                      color: "#000",
                      fontFamily: "f_regular",
                      fontSize: 18,
                    }}
                  >
                    Name:{" "}
                  </Text>
                  <Text
                    style={{
                      color: "#34495e",
                      fontFamily: "f_light",
                      fontSize: 18,
                    }}
                  >
                    {item.name}
                  </Text>
                </HStack>
              </VStack>
              <Button
                variant="unstyled"
                onPress={() => {
                  // this.deleteGeofence(this,item.id)
                }}
              >
                <Icon
                  as={Ionicons}
                  name="close-circle"
                  size="sm"
                  color="gray.500"
                />
              </Button>
            </HStack>
          </Pressable>
        </Box>
      );
    });
  }

  checkGeofence(ref, user_id, geofence_id) {
    this.setState({ progressVisible: true });

    var myParams =
      "tab=check_geofence&user_id=" + user_id + "&geofence_id=" + geofence_id;
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url =
      "http://ournotify.com/traccar_service/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf";
    http.open("POST", url, true);
    http.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    http.onreadystatechange = function () {
      //Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {
        console.log("----check geofence " + http.response);
      }
    };
    http.send(myParams);
  }
}
