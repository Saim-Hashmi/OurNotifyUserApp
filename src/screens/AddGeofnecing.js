/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow
 */

import { Component } from "react";
import { View, Image, Dimensions, Alert } from "react-native";
import { Input, Button, Box, Text } from "native-base";
import MapView, { Marker } from "react-native-maps";
import { Dialog } from "react-native-simple-dialogs";
import AsyncStorage from "@react-native-async-storage/async-storage";
import api from "../utils/api";
const width = Dimensions.get("window").width;

export default class AddGeofencing extends Component {
  // #1055A9
  static navigationOptions = {
    header: null,
  };

  constructor() {
    super();
    this.state = {
      pointOfInt: [],
      dialogVisible: false,
      geofencename: "",
      userId: "",
      lang: null,
    };
  }
  componentDidMount() {
    AsyncStorage.getItem("language").then((val) => {
      if (val != null) {
        var parse = JSON.parse(val);
        this.setState({
          lang: parse,
        });
      }
    });

    AsyncStorage.getItem("userdata").then((val) => {
      json = JSON.parse(val);
      this.setState({ userId: json.tid });
    });
  }
  render() {
    let Value = this.state.lang;
    return (
      <Box safeArea flex={1} bg="#052a7a">
        <Dialog
          visible={this.state.dialogVisible}
          onTouchOutside={() => this.setState({ dialogVisible: false })}
        >
          <Box p={2}>
            <Text style={{ fontSize: 15, fontFamily: "f_regular" }}>
              {api.print("Enternameforgeofencing", Value)}
            </Text>

            <Input
              style={{
                borderColor: "#ccc",
                borderWidth: 1,
                borderRadius: 5,
                marginTop: 5,
                fontFamily: "f_regular",
              }}
              multiline={true}
              h={20}
              onChangeText={(geofencename) => this.setState({ geofencename })}
              value={this.state.geofencename}
            />
            <Button
              mt={4}
              bg="#ffc239"
              rounded="md"
              onPress={() => {
                json = this.latlngToParams(this.state.pointOfInt);
                this.addGeofence(this, json);
              }}
            >
              <Text style={{ color: "#000", fontFamily: "f_regular" }}>
                {api.print("AddGeofence", Value)}
              </Text>
            </Button>
          </Box>
        </Dialog>

        <View style={{ flex: 1 }}>
          <MapView
            style={{ flex: 1 }}
            initialRegion={{
              latitude: 25.375172,
              longitude: 68.348776,
              latitudeDelta: 0.0922,
              longitudeDelta: 0.0421,
            }}
            onPress={(event) => {
              coords = event.nativeEvent.coordinate;
              pointOfInt = this.state.pointOfInt;
              pointOfInt.push(coords);
              this.setState({ pointOfInt: pointOfInt });
            }}
          >
            {/* {this.state.pointOfInt.length>0                &&
     <Polygon 
        coordinates={this.state.pointOfInt }
        strokeColor="#000" // fallback for when `strokeColors` is not supported by the map-provider
      
        strokeWidth={6}
	    />} */}
            {this.print_markers(this, this.state.pointOfInt)}
          </MapView>
        </View>

        <Button
          bg="#ffc239"
          rounded="md"
          mx={10}
          mb={4}
          onPress={() => {
            this.setState({ dialogVisible: true });
          }}
        >
          <Text style={{ color: "#000", fontFamily: "f_regular" }}>
            {api.print("AddGeofence", Value)}
          </Text>
        </Button>
      </Box>
    );
  }

  print_markers(ref, list) {
    return list.map((m, i) => {
      return (
        <Marker
          coordinate={m}
          // title={m.title}
          key={`marker-${i}`}
        >
          <View>
            <Image
              style={{ width: 50, height: 50, resizeMode: "contain" }}
              source={require("../imgs/marker_icon.png")}
            ></Image>
          </View>
          {/* {check ? <View ><Image style={{ resizeMode: 'center', height: 30, width: 30 }} source={require('../imgs/marker_cheked.png')} /></View> : <View><Image style={{ resizeMode: 'center', height: 30, width: 30 }} source={require('../imgs/marker_un_cheked.png')} /></View>} */}
          {/* {check ? <View ><Image style={{ resizeMode: 'contain', height: 40, width: 40 }} source={require('../imgs/marker_cheked.png')} /></View> : <View><Image style={{ resizeMode: 'contain', height: 40, width: 40 }} source={require('../imgs/marker_un_cheked.png')} /></View>} */}
        </Marker>
      );
    });
  }

  latlngToParams(latlng) {
    console.log(JSON.stringify(latlng));
    paramStr = "";
    latlng.map((latlng) => {
      console.log("====>  " + latlng);
      if (paramStr != "") paramStr += ", ";
      paramStr += latlng.latitude + " " + latlng.longitude;
    });
    // console.log(paramStr);
    var data = {
      id: -1,
      name: this.state.geofencename,
      description: "",
      area: "POLYGON((" + paramStr + "))",
      calendarId: "0",
    };

    return JSON.stringify(data);
  }
  addGeofence(ref, json) {
    this.setState({ progressVisible: true });
    var myParams =
      "tab=traccar_custom&url=http://ournotify.com:8082/api/geofences&fields=" +
      json;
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
        if (http.response != "") {
          alert("Error occured please try again!");
        }
        ref.setState({ progressVisible: false });
      }
    };
    http.send(myParams);
  }

  assigneGeofence(ref, user_id, geofence_id) {
    this.setState({ progressVisible: true });
    fields = { userId: user_id, geofenceId: geofence_id };
    json = JSON.stringify(fields);
    var myParams =
      "tab=traccar_custom&url=http://ournotify.com:8082/api/permissions&fields=" +
      json;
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

        ref.setState({ progressVisible: true });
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
            "JSON Parse Error in AddGeofnecing.js",
            e,
            http.response,
          );
          return;
        }
      }
    };
    http.send(myParams);
  }
}
