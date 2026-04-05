import React, { Component } from "react";
import {
  Platform,
  View,
  Image,
  Dimensions,
  Animated,
  Easing,
} from "react-native";
import {
  Button,
  Box,
  Badge,
  Text,
  HStack,
  VStack,
  Center,
  Icon,
} from "native-base";
import * as Font from "expo-font";
import AsyncStorage from "@react-native-async-storage/async-storage";
import api from "../utils/api";
const width = Dimensions.get("window").width;
import MapView, { Marker } from "react-native-maps";
import moment from "moment";
const { height } = Dimensions.get("screen");
import Ionicons from "@expo/vector-icons/Ionicons";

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

export default class ShowAllDevices extends Component {
  // #1055A9

  static navigationOptions = {
    headerStyle: {
      backgroundColor: "#1055A9",

      color: "#fff",
    },
    headerTintColor: "#fff",
    headerTitleStyle: {
      fontWeight: "bold",
      color: "#fff",
    },
  };

  constructor() {
    super();
    this.state = {
      hours: {},
      active: null,
      activeModal: null,
      isNormal: true,
      fontLoaded: false,
      marker_arr: [],
      device_locations: null,
      selected_index: -1,
      selected_data: null,
      cardata: {},
      lang: null,
    };
  }
  handleHours = (id, value) => {
    const { hours } = this.state;
    hours[id] = value;

    this.setState({ hours });
  };

  xvalue = new Animated.Value(-30);

  _moveAnimation = () => {
    Animated.timing(this.xvalue, {
      toValue: 15,
      duration: 500,
      easing: Easing.linear,
    }).start();
  };
  UNSAFE_componentWillMount() {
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
      this.getDevices(this, json.id);
    });

    Font.loadAsync({
      f_bold: require("../../assets/fonts/Cairo-Bold.ttf"),
      f_regular: require("../../assets/fonts/Cairo-Regular.ttf"),
      f_light: require("../../assets/fonts/Cairo-Light.ttf"),
    }).then(() => {
      this.setState({ fontLoaded: true });
    });
  }

  componentDidMount() {
    AsyncStorage.getItem("selected_device").then((val) => {
      if (val != null) {
        json = JSON.parse(val);
        this.setState({ deviceId: json.device_id, device: json });
        this.deviceData(this, json.device_id);
      }
    });
  }

  getStatus(data) {
    val = "unknown";

    isMoving = data.ignition && data.motion;

    isIdle = data.ignition && !data.motion;
    isParked = !data.ignition && !data.motion;

    if (isMoving) {
      // val = "Moving"
      val = api.print("Moving", this.state.lang);
    }

    if (isIdle) {
      // val = "Idle"
      val = api.print("Idle", this.state.lang);
    }

    if (isParked) {
      val = api.print("Parked", this.state.lang);
    }

    return val;
  }
  render() {
    let Value = this.state.lang;

    data = this.state.selected_data;
    return (
      <Box safeArea flex={1}>

        <MapView
          ref={(map) => {
            this.map = map;
          }}
          style={{ flex: 1 }}
          mapPadding={{ top: 100, right: 100, bottom: 100, left: 100 }}
          //    customMapStyle={mapStyle}
          maxZoomLevel={this.state.isNormal ? 16 : 20}
          mapType={this.state.isNormal ? "standard" : "hybrid"}
          initialRegion={{
            latitude: 25.375172,
            longitude: 68.348776,
            latitudeDelta: 0.009,
            longitudeDelta: 0.009,
          }}
        >
          {this.state.device_locations &&
            this.print_markers(this, this.state.device_locations)}
        </MapView>

        {data != null && (
          <Animated.View
            style={{
              marginLeft: 15,
              marginBottom: this.xvalue,
              marginRight: 15,

              backgroundColor: "#fff",
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              borderRadius: 5,
              padding: 10,
            }}
          >
            {/* okoko */}
            <HStack
              space={2}
              alignItems="center"
              alignSelf={Value ? "flex-end" : "flex-start"}
            >
              <Text
                style={{ color: "#000", fontSize: 17, fontFamily: "f_bold" }}
              >
                {data.name}
              </Text>
              <Badge bg="#1055A9" rounded="sm">
                <Text
                  style={{ color: "#fff", fontSize: 12, fontFamily: "f_light" }}
                >
                  {this.getStatus(data.attributes)}
                </Text>
              </Badge>
            </HStack>
            {/* <Text style={{color:"#000",fontSize:14,fontFamily:'f_regular'}}>Milage: {parseFloat(data.attributes.totalDistance/1000).toFixed(2)} KM</Text> */}
            <Text
              style={{ color: "#000", fontSize: 14, fontFamily: "f_regular" }}
            >
              {api.print("Ignition", Value)}{" "}
              {this.state.cardata != null
                ? this.state.cardata.attributes.ignition
                  ? "ON"
                  : "OFF"
                : "No Data Found!"}
            </Text>
            <Text
              style={{
                color: "#000",
                fontSize: 14,
                fontFamily: "f_regular",
                textAlign: Value ? "right" : "left",
              }}
            >
              {api.print("Speed", Value)}{" "}
              {this.state.cardata != null ? this.state.cardata.speed : "0"} KM/h
            </Text>

            {/* <Text style={{color:"#000",fontSize:14,fontFamily:'f_regular'}}>Date And Time: {moment(moment(this.state.cardata.time, 'YYYY-MM-DD HH:mm:ss').toDate()).format('DD/MMM/YYYY - hh:mm a') }</Text> */}
            <Text
              style={{ color: "#000", fontSize: 14, fontFamily: "f_regular" }}
            >
              {api.print("Dandtime", Value)}:{" "}
              {this.state.cardata != null
                ? moment(
                    moment(
                      this.state.cardata.time,
                      "YYYY-MM-DD HH:mm:ss",
                    ).toDate(),
                  ).format("DD/MMM/YYYY - hh:mm a")
                : "00:00"}
            </Text>
          </Animated.View>
        )}

        <Button
          variant="unstyled"
          style={{
            alignSelf: "flex-end",
            width: 60,
            height: 60,
            borderRadius: 30,
            marginBottom: data != null ? 150 : 10,
            marginRight: 10,
            position: "absolute",
            bottom: 0,
          }}
          onPress={() => {
            this.setState({
              isNormal: !this.state.isNormal,
            });
          }}
        >
          <Image
            style={{ width: 60, height: 60, resizeMode: "contain" }}
            source={require("../../src/imgs/ico_satliteView.png")}
          />
        </Button>
        <Button
          variant="unstyled"
          onPress={() => {
            this.props.navigation.goBack();
          }}
          style={{ position: "absolute", top: 35 }}
        >
          <Icon as={Ionicons} name="arrow-back" color="white" />
        </Button>
      </Box>
    );
  }
  getDevices(ref, id) {
    this.setState({ progressVisible: true });

    var myParams = "tab=get_all_locations&user_id=" + id;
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
          console.warn(
            "JSON Parse Error in ShowAllDevices.js",
            e,
            http.response,
          );
          return;
        }

        list = ojson.device_locations;
        ref.setState({
          device_locations: list,
        });
        ref.fit(ref);

        // alert(ojson.device_id)
        //  ref.setState({list})
      }
    };
    http.send(myParams);
  }
  print_markers(ref, list) {
    console.log("print_markers" + JSON.stringify(list));

    return list.map((m, i) => {
      return (
        <Marker
          key={i}
          coordinate={{
            latitude: parseFloat(m.latitude),
            longitude: parseFloat(m.longitude),
          }}
          title={m.name}
          // key={i}
          image={
            Platform.OS == "android"
              ? require("../imgs/marker_icon.png")
              : undefined
          }
          onPress={() => {
            this.setState({ selected_index: i, selected_data: m });
            this.deviceData(this, m.device_id);
            // alert(m.device_id)

            ref._moveAnimation();
          }}
        ></Marker>
      );
    });
  }

  deviceData(ref, deviceId) {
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
        console.log("response showAllDevices : " + http.response);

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
            "JSON Parse Error in ShowAllDevices.js",
            e,
            http.response,
          );
          return;
        }
        if (ojson.code == 0) {
          ref.setState({
            cardata: ojson.result,
          });
        } else {
          ref.setState({
            cardata: null,
          });
        }
      }
    };
    http.send(myParams);
  }

  fit(ref) {
    setTimeout(function () {
      //Put All Your Code Here, Which You Want To Execute After Some Delay Time.
      if (ref.map != null) {
        ref.map.fitToElements(true);
      }
    }, 200);
  }
}
