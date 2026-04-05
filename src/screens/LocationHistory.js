import React, { Component } from "react";
import {
  Platform,
  StyleSheet,
  Text,
  View,
  Image,
  ActivityIndicator,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import {
  Icon,
  Input,
  ScrollView as NBScrollView,
  Button,
  Box,
  List,
  Spinner,
  Toast,
  HStack,
  VStack,
  Center,
  Heading,
  Select,
  TextArea,
  Spacer,
  Container,
} from "native-base";
import Ionicons from "@expo/vector-icons/Ionicons";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import Placeholder, { Line, Media } from "rn-placeholder";
import AsyncStorage from "@react-native-async-storage/async-storage";
const width = Dimensions.get("window").width;
import MapView, {
  ProviderPropType,
  Marker,
  Polyline,
  AnimatedRegion,
  PROVIDER_GOOGLE,
} from "react-native-maps";

import DateTimePicker from "react-native-modal-datetime-picker";
import moment from "moment";
import Axios from "axios";
// import {  } from 'react-native-simple-dialogs';
import { Dialog, ProgressDialog } from "react-native-simple-dialogs";
import AnimatedPolyline from "react-native-maps-animated-polyline";

import AutoHeightImage from "react-native-auto-height-image";
const screen = Dimensions.get("window");

const ASPECT_RATIO = screen.width / screen.height;

const LATITUDE_DELTA = 0.05;
const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO;
const one_day = 1000 * 60 * 60 * 24; // one day mills
const mapStyle = [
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

const trip_data = [
  { deviceId: 93 },
  {
    deviceId: 93,
    deviceName: "ET900",
    distance: 258.68999999947846,
    averageSpeed: 5.1050463636363625,
    maxSpeed: 8.09935,
    spentFuel: 0,
    startPositionId: 15715225,
    endPositionId: 15715287,
    startLat: 25.349876666666667,
    startLon: 68.38174944444445,
    endLat: 25.350325,
    endLon: 68.38376,
    startTime: "2019-05-23T20:59:41.000+0000",
    startAddress: null,
    endTime: "2019-05-23T21:01:08.000+0000",
    endAddress: null,
    duration: 87000,
    driverUniqueId: null,
    driverName: null,
  },
  {
    deviceId: 93,
    deviceName: "ET900",
    distance: 283.410000000149,
    averageSpeed: 4.22437,
    maxSpeed: 7.5594,
    spentFuel: 0,
    startPositionId: 15718110,
    endPositionId: 15718176,
    startLat: 25.350263333333334,
    startLon: 68.38385444444444,
    endLat: 25.349796666666666,
    endLon: 68.38186333333333,
    startTime: "2019-05-23T22:33:46.000+0000",
    startAddress: null,
    endTime: "2019-05-23T22:35:45.000+0000",
    endAddress: null,
    duration: 119000,
    driverUniqueId: null,
    driverName: null,
  },
  {
    deviceId: 93,
    deviceName: "ET900",
    distance: 15514.700000000186,
    averageSpeed: 9.722431632047483,
    maxSpeed: 31.3175,
    spentFuel: 0,
    startPositionId: 15720668,
    endPositionId: 15723088,
    startLat: 25.349915,
    startLon: 68.38178333333333,
    endLat: 25.349806666666666,
    endLon: 68.381835,
    startTime: "2019-05-23T23:47:30.000+0000",
    startAddress: null,
    endTime: "2019-05-24T00:46:23.000+0000",
    endAddress: null,
    duration: 3533000,
    driverUniqueId: null,
    driverName: null,
  },
  {
    deviceId: 93,
    deviceName: "ET900",
    distance: 952.8199999993667,
    averageSpeed: 5.10504931818182,
    maxSpeed: 14.5788,
    spentFuel: 0,
    startPositionId: 15723858,
    endPositionId: 15724082,
    startLat: 25.349838333333334,
    startLon: 68.38160611111111,
    endLat: 25.349864999999998,
    endLon: 68.38179166666667,
    startTime: "2019-05-24T01:07:58.000+0000",
    startAddress: null,
    endTime: "2019-05-24T01:13:35.000+0000",
    endAddress: null,
    duration: 337000,
    driverUniqueId: null,
    driverName: null,
  },
  {
    deviceId: 93,
    deviceName: "ET900",
    distance: 516.6800000006333,
    averageSpeed: 3.3379166666666675,
    maxSpeed: 10.2592,
    spentFuel: 0,
    startPositionId: 15728935,
    endPositionId: 15729318,
    startLat: 25.349796666666666,
    startLon: 68.38170833333334,
    endLat: 25.349883333333334,
    endLon: 68.38184833333334,
    startTime: "2019-05-24T04:31:51.000+0000",
    startAddress: null,
    endTime: "2019-05-24T04:47:35.000+0000",
    endAddress: null,
    duration: 944000,
    driverUniqueId: null,
    driverName: null,
  },
  {
    deviceId: 93,
    deviceName: "ET900",
    distance: 88.02000000048429,
    averageSpeed: 4.049675,
    maxSpeed: 6.47948,
    spentFuel: 0,
    startPositionId: 15730597,
    endPositionId: 15730611,
    startLat: 25.34982666666667,
    startLon: 68.381805,
    endLat: 25.349996666666666,
    endLon: 68.38155166666667,
    startTime: "2019-05-24T05:47:40.000+0000",
    startAddress: null,
    endTime: "2019-05-24T05:48:18.000+0000",
    endAddress: null,
    duration: 38000,
    driverUniqueId: null,
    driverName: null,
  },
  {
    deviceId: 93,
    deviceName: "ET900",
    distance: 7622.089999999851,
    averageSpeed: 13.048179826086962,
    maxSpeed: 34.5572,
    spentFuel: 0,
    startPositionId: 15738101,
    endPositionId: 15738764,
    startLat: 25.350018333333335,
    startLon: 68.38156666666667,
    endLat: 25.389861666666665,
    endLon: 68.367065,
    startTime: "2019-05-24T10:11:04.000+0000",
    startAddress: null,
    endTime: "2019-05-24T10:27:43.000+0000",
    endAddress: null,
    duration: 999000,
    driverUniqueId: null,
    driverName: null,
  },
  {
    deviceId: 93,
    deviceName: "ET900",
    distance: 4492.3300000000745,
    averageSpeed: 10.131452548387104,
    maxSpeed: 35.0972,
    spentFuel: 0,
    startPositionId: 15739090,
    endPositionId: 15739519,
    startLat: 25.389943333333335,
    startLon: 68.36704611111111,
    endLat: 25.36661,
    endLon: 68.36614833333333,
    startTime: "2019-05-24T10:38:01.000+0000",
    startAddress: null,
    endTime: "2019-05-24T10:51:29.000+0000",
    endAddress: null,
    duration: 808000,
    driverUniqueId: null,
    driverName: null,
  },
  {
    deviceId: 93,
    deviceName: "ET900",
    distance: 4148.0099999997765,
    averageSpeed: 7.619396203703705,
    maxSpeed: 36.1771,
    spentFuel: 0,
    startPositionId: 15740235,
    endPositionId: 15741087,
    startLat: 25.36657333333333,
    startLon: 68.36626833333334,
    endLat: 25.350068333333336,
    endLon: 68.38156833333333,
    startTime: "2019-05-24T11:14:05.000+0000",
    startAddress: null,
    endTime: "2019-05-24T11:36:55.000+0000",
    endAddress: null,
    duration: 1370000,
    driverUniqueId: null,
    driverName: null,
  },
  {
    deviceId: 93,
    deviceName: "ET900",
    distance: 2017.0099999997765,
    averageSpeed: 8.670464038461535,
    maxSpeed: 19.4385,
    spentFuel: 0,
    startPositionId: 15743498,
    endPositionId: 15743763,
    startLat: 25.350016666666665,
    startLon: 68.38156833333333,
    endLat: 25.363356111111113,
    endLon: 68.37996166666667,
    startTime: "2019-05-24T12:42:19.000+0000",
    startAddress: null,
    endTime: "2019-05-24T12:49:38.000+0000",
    endAddress: null,
    duration: 439000,
    driverUniqueId: null,
    driverName: null,
  },
  {
    deviceId: 93,
    deviceName: "ET900",
    distance: 1838.2200000006706,
    averageSpeed: 10.142438378378369,
    maxSpeed: 25.9179,
    spentFuel: 0,
    startPositionId: 15745455,
    endPositionId: 15745644,
    startLat: 25.363214999999997,
    startLon: 68.38015833333333,
    endLat: 25.349906666666666,
    endLon: 68.38173666666667,
    startTime: "2019-05-24T13:42:48.000+0000",
    startAddress: null,
    endTime: "2019-05-24T13:48:06.000+0000",
    endAddress: null,
    duration: 318000,
    driverUniqueId: null,
    driverName: null,
  },
  {
    deviceId: 93,
    deviceName: "ET900",
    distance: 528.9500000001863,
    averageSpeed: 3.8741916749999996,
    maxSpeed: 12.419,
    spentFuel: 0,
    startPositionId: 15746082,
    endPositionId: 15746788,
    startLat: 25.34989277777778,
    startLon: 68.38176833333334,
    endLat: 25.350036666666664,
    endLon: 68.38165666666667,
    startTime: "2019-05-24T14:02:30.000+0000",
    startAddress: null,
    endTime: "2019-05-24T14:25:05.000+0000",
    endAddress: null,
    duration: 1355000,
    driverUniqueId: null,
    driverName: null,
  },
  {
    deviceId: 93,
    deviceName: "ET900",
    distance: 5488.5800000000745,
    averageSpeed: 14.05863743902439,
    maxSpeed: 31.3175,
    spentFuel: 0,
    startPositionId: 15752192,
    endPositionId: 15752787,
    startLat: 25.35002777777778,
    startLon: 68.38170444444444,
    endLat: 25.374985000000002,
    endLon: 68.34834777777778,
    startTime: "2019-05-24T17:13:01.000+0000",
    startAddress: null,
    endTime: "2019-05-24T17:25:00.000+0000",
    endAddress: null,
    duration: 719000,
    driverUniqueId: null,
    driverName: null,
  },
];
export default class ShowAllDevices extends Component {
  // #1055A9
  static navigationOptions = {
    header: null,
  };

  onSwipe(gestureName, gestureState) {
    const { SWIPE_UP, SWIPE_DOWN, SWIPE_LEFT, SWIPE_RIGHT } = swipeDirections;
    this.setState({ gestureName: gestureName });
    switch (gestureName) {
      case SWIPE_UP:
        this.setState({ backgroundColor: "red" });
        break;
      case SWIPE_DOWN:
        this.setState({ backgroundColor: "green" });
        break;
      case SWIPE_LEFT:
        this.setState({ backgroundColor: "blue" });
        break;
      case SWIPE_RIGHT:
        this.setState({ backgroundColor: "yellow" });
        break;
    }
  }

  constructor() {
    super();
    var t = moment();
    var oneday = 1000 * 60 * 60 * 24;

    let second = moment(t - oneday * 1).format("DD,MMM YYYY");
    let third = moment(t - oneday * 2).format("DD,MMM YYYY");

    this.state = {
      playSpeed: 0,
      isCustomSelect: false,
      selectDays: "",
      isplay: false,
      isPlayButtonDisable: true,
      timerId: 0,
      isNormal: true,
      marker_arr: [],
      marker_arr2: [],
      list_current_loc: null,
      address: null,
      list_click_index: null,
      start_date_dial: false,
      tru_date_dial: false,
      startDate: "",
      endDate: "",
      deviceId: "0",
      customTimeDialog: false,
      isFirstLoaded: false,
      isSecondLoaded: false,
      isThirdLoaded: false,
      isCustomLoaded: true,
      progressVisible: false,
      historylist: [],
      historyArray: [
        { date: "Today", milage: "0.0", avspeed: "0" },
        { date: second, milage: "0.0", avspeed: "0" },
        { date: third, milage: "0.0", avspeed: "0" },
        { date: "Custom", milage: "0.0", avspeed: "0" },
      ],
      firstHistory: [],
      secondHistory: [],
      trips: [],
      coordinate: {
        latitude: 31.341797,
        longitude: 71.696999,
        latitudeDelta: undefined,
        longitudeDelta: undefined,
      },
      index: 0,
      latitude: 0,
      longitude: 0,
      LATITUDE_DELTA: 0.05,
      LONGITUDE_DELTA: 0.05 * ASPECT_RATIO,
      pickerValue: 0,
    };
  }

  moveMarker = () => {
    const arr = this.state.marker_arr;
    const index = this.state.index;
    if (index < arr.length) {
      const loc = arr[index];
      this.animate(loc);
      this.setState({
        index: index + 1,
        latitude: loc.latitude,
        longitude: loc.longitude,
        playSpeed: this.state.historylist[index].speed,
        playTime: this.state.historylist[index].serverTime,
      });
    } else {
      clearInterval(this.state.timerId);
      this.setState({ isplay: false, index: 0 });
    }
  };

  animate(latlng) {
    const { coordinate } = this.state;
    const newCoordinate = {
      latitude: latlng.latitude,
      longitude: latlng.longitude,
    };

    const region = {
      latitude: latlng.latitude,
      longitude: latlng.longitude,
      latitudeDelta: 0.0025,
      longitudeDelta: 0.0025,
    };
    this.setState({ coordinate: newCoordinate });
    // coordinate.timing(newCoordinate).start();
    // this.refs.map.animateToRegion(region, 500)

    // if (this.map != null) {
    //   this.map.fitToElements(true);
    // }
  }

  componentWillUnmount() {
    // Remove clearInterval on backpress
    if (this.state.isplay) {
      this.setState({ isplay: false });
      clearInterval(this.state.timerId);
    }
  }

  UNSAFE_componentWillMount() {
    AsyncStorage.getItem("selected_device").then((val) => {
      let json = JSON.parse(val);

      this.setState({ deviceId: json.device_id });
      var t = moment();
      var oneday = 1000 * 60 * 60 * 24;
      // yyyy-MM-dd'T'HH:mm:ss
      // ds1 = moment(t).format('YYYY-MM-DDT00:00:00');
      // de1 = moment(t).format('YYYY-MM-DDTHH:mm:ss');
      // today = moment(d).toISOString()
      let d = new Date();

      let today = moment(d).toISOString();
      let ds1 = moment(d).format("YYYY-MM-DDT00:00:00");
      this.getTrips(this, ds1, moment().toISOString(), json.device_id);
      // ds1 = moment(d).format('YYYY-MM-DDT00:00:00');
      // this.getTrips(this, ds1 + ".000Z", de1 + ".000Z", json.device_id)
    });
    //  this. getDevices(this)

    // alert(ds1 + ' - ' + de1)
  }

  getMapRegion = () => ({
    latitude: this.state.latitude,
    longitude: this.state.longitude,
    latitudeDelta: this.state.LATITUDE_DELTA,
    longitudeDelta: this.state.LONGITUDE_DELTA,
  });

  showMarkers(region) {
    let zoom = Math.round(Math.log(360 / region.longitudeDelta) / Math.LN2);
    this.setState({ LONGITUDE_DELTA: zoom });
  }

  render() {
    var t = moment();
    let ds1 = moment(t).format("YYYY-MM-DD'T'HH:mm:ss");

    return (
      <Box flex={1}>
        <Box flex={1}>
          {Platform.OS == "android" && (
            <ProgressDialog
              visible={this.state.progressVisible}
              title="Processing"
              message="Please, wait..."
            />
          )}

          {/* not used/ */}
          <Dialog
            // visible={this.state.customTimeDialog}
            visible={false}
            dialogStyle={{ height: 180, borderRadius: 10 }}
            onTouchOutside={() => this.setState({ customTimeDialog: false })}
          >
            {/* <View style={{ backgroundColor: '#fff', borderRadius: 10 }}> */}
            <View>
              <Text
                style={{
                  color: "#333",
                  fontSize: 18,
                  fontFamily: "f_regular",
                  textAlign: "left",
                }}
              >
                Select Custom Range
              </Text>

              {this.state.isCustomSelect ? (
                <View
                  style={{
                    width: "100%",
                    alignItems: "center",
                    justifyContent: "center",
                    paddingLeft: 20,
                    paddingRight: 20,
                    paddingTop: 20,
                  }}
                  flexDirection="row"
                >
                  <Button
                    block
                    transparent
                    style={{ width: "45%" }}
                    onPress={() => {
                      this.setState({
                        start_date_dial: true,
                        customTimeDialog: false,
                      });
                    }}
                  >
                    <Text
                      style={{
                        color: "#000",
                        fontSize: 16,
                        fontFamily: "f_regular",
                        lineHeight: 20,
                        textAlign: "center",
                      }}
                    >
                      {this.state.startDate == ""
                        ? "Start Date"
                        : moment(
                            moment(
                              this.state.startDate,
                              "YYYY-MM-DDTHH:mm:ss",
                            ).toDate(),
                          ).format("DD-MMM hh:mma")}
                    </Text>
                  </Button>
                  <Text
                    style={{
                      width: "10%",
                      textAlign: "center",
                      fontFamily: "f_light",
                    }}
                  >
                    To
                  </Text>
                  <Button
                    transparent
                    block
                    style={{ width: "45%" }}
                    onPress={() => {
                      this.setState({ end_date_dial: true });
                    }}
                  >
                    <Text
                      style={{
                        color: "#000",
                        fontSize: 16,
                        fontFamily: "f_regular",
                        lineHeight: 20,
                        textAlign: "center",
                      }}
                    >
                      {this.state.endDate == ""
                        ? "End Data"
                        : moment(
                            moment(
                              this.state.endDate,
                              "YYYY-MM-DDTHH:mm:ss",
                            ).toDate(),
                          ).format("DD-MMM hh:mma")}
                    </Text>
                  </Button>
                </View>
              ) : (
                <Item
                  picker
                  style={{
                    borderBottomWidth: 0,
                    justifyContent: "center",
                    alignItems: "center",
                    paddingTop: 15,
                    marginLeft: Platform.OS == "ios" ? 10 : 0,
                  }}
                >
                  <Picker
                    mode="dropdown"
                    // style={{ width: '100%', transform: [
                    //     { scaleX: 0.9 },
                    //     { scaleY: 0.9 },
                    //  ] }}
                    style={{
                      width: Platform.OS == "ios" ? "100%" : 0,
                      justifyContent: "space-between",
                    }}
                    textStyle={{ textAlign: "left" }}
                    placeholder="Select Days"
                    placeholderStyle={{ color: "#bfc6ea", fontSize: 2 }}
                    placeholderIconColor="#007aff"
                    selectedValue={this.state.selectDays}
                    onValueChange={(value, i) => {
                      this.setState({ selectDays: value, pickerValue: value });
                    }}
                  >
                    <Picker.Item key="-1" label="Select Days" value="" />
                    <Picker.Item key="1" label="Today" value="1" />
                    <Picker.Item key="2" label="Yesterday" value="2" />
                    <Picker.Item key="3" label="3 Days" value="3" />
                    <Picker.Item key="4" label="4 Days" value="4" />
                    <Picker.Item key="5" label="5 Days" value="5" />
                    <Picker.Item key="6" label="1 Week" value="6" />
                  </Picker>
                </Item>
              )}

              <View style={{ paddingTop: 10 }}>
                <View style={{ flexDirection: "row", width: "100%" }}>
                  <View style={{ width: "60%" }}>
                    <Button
                      transparent
                      style={{
                        width: 100,
                        borderWidth: 1,
                        borderColor: "#707070",
                        borderRadius: 10,
                        justifyContent: "center",
                      }}
                      onPress={() => {
                        this.setState({
                          isCustomSelect: !this.state.isCustomSelect,
                        });
                      }}
                    >
                      {this.state.isCustomSelect ? (
                        <Text
                          style={{
                            fontSize: 15,
                            textAlign: "center",
                            color: "#333",
                            fontFamily: "f_regular",
                          }}
                        >
                          Normal Select
                        </Text>
                      ) : (
                        <Text
                          style={{
                            fontSize: 15,
                            textAlign: "center",
                            color: "#333",
                            fontFamily: "f_regular",
                          }}
                        >
                          Custom Date
                        </Text>
                      )}
                    </Button>
                  </View>
                  <View
                    style={{
                      width: "45%",
                      alignSelf: "flex-end",
                      flexDirection: "row",
                      justifyContent: "flex-end",
                    }}
                  >
                    <Button
                      onPress={() => this.setState({ customTimeDialog: false })}
                      bg="#052a7a"
                      borderColor="#7a8eba"
                      borderWidth={1}
                      rounded="md"
                      h={10}
                      px={6}
                    >
                      <Text
                        style={{
                          color: "#fff",
                          fontFamily: "f_nxbold",
                          fontSize: 16,
                        }}
                      >
                        Cancel
                      </Text>
                    </Button>
                    <Button
                      style={{ marginLeft: 10 }}
                      onPress={() => {
                        var today,
                          yesterday,
                          three_days,
                          four_days,
                          five_days,
                          one_week;
                        var strdate = moment(
                          moment(
                            this.state.startDate,
                            "YYYY-MM-DDTHH:mm:ss",
                          ).toDate(),
                        );
                        var enddate = moment(
                          moment(
                            this.state.endDate,
                            "YYYY-MM-DDTHH:mm:ss",
                          ).toDate(),
                        );

                        var edate = "";
                        if (this.state.endDate == "") {
                          edate = moment().format("YYYY-MM-DDTHH:mm:ss");
                        } else {
                          edate = this.state.endDate;
                        }

                        if (!this.state.isCustomSelect) {
                          if (this.state.selectDays != "") {
                            if (this.state.pickerValue == "1") {
                              let d = new Date();

                              let today = moment(d).toISOString();
                              let ds1 = moment(d).format("YYYY-MM-DDT00:00:00");
                              this.getTrips(
                                this,
                                ds1,
                                moment().toISOString(),
                                this.state.deviceId,
                              );
                            } else if (this.state.pickerValue == "2") {
                              alert("Dddd");
                              let d = new Date();
                              d.setDate(d.getDate() - 1000 * 60 * 60 * 24);
                              let yesterday = moment(d).toISOString();
                              this.getTrips(
                                this,
                                yesterday,
                                moment().toISOString(),
                                this.state.deviceId,
                              );

                              console.log(
                                "Yesterday " + yesterday + " endDate" + edate,
                              );
                            } else if (this.state.pickerValue == "3") {
                              var d = new Date();
                              d.setDate(d.getDate() - 3);
                              three_days = moment(d).format(
                                "YYYY-MM-DDTHH:mm:ss",
                              );
                              this.getTrips(
                                this,
                                three_days + ".000Z",
                                edate + ".000Z",
                                this.state.deviceId,
                              );

                              console.log(
                                "three_days " + three_days + " endDate" + edate,
                              );
                            } else if (this.state.pickerValue == "4") {
                              var d = new Date();
                              d.setDate(d.getDate() - 4);
                              four_days = moment(d).format(
                                "YYYY-MM-DDTHH:mm:ss",
                              );
                              this.getTrips(
                                this,
                                four_days + ".000Z",
                                edate + ".000Z",
                                this.state.deviceId,
                              );

                              console.log(
                                "four_days " + four_days + " endDate" + edate,
                              );
                            } else if (this.state.pickerValue == "5") {
                              var d = new Date();
                              d.setDate(d.getDate() - 5);
                              five_days = moment(d).format(
                                "YYYY-MM-DDTHH:mm:ss",
                              );
                              this.getTrips(
                                this,
                                five_days + ".000Z",
                                edate + ".000Z",
                                this.state.deviceId,
                              );

                              console.log(
                                "five_days " + five_days + " endDate" + edate,
                              );
                            } else if (this.state.pickerValue == "6") {
                              var d = new Date();
                              d.setDate(d.getDate() - 7);
                              one_week = moment(d).format(
                                "YYYY-MM-DDTHH:mm:ss",
                              );
                              this.getTrips(
                                this,
                                one_week + ".000Z",
                                edate + ".000Z",
                                this.state.deviceId,
                              );
                              console.log(
                                "one_week " + one_week + " endDate" + edate,
                              );
                            }
                          }
                        } else {
                          if (Math.abs(strdate.diff(edate, "days")) <= 7) {
                            this.getTrips(
                              this,
                              this.state.startDate + ".000Z",
                              edate + ".000Z",
                              this.state.deviceId,
                            );
                          } else {
                            Toast.show({
                              text: "You can select date with in one week time period",
                              duration: 3000,
                            });
                          }
                        }
                        this.setState({ customTimeDialog: false });
                        console.log("===" + this.state.pickerValue);
                      }}
                      bg="#052a7a"
                      borderColor="#7a8eba"
                      borderWidth={1}
                      rounded="md"
                      h={10}
                      px={6}
                    >
                      <Text
                        style={{
                          color: "#fff",
                          fontFamily: "f_nxbold",
                          fontSize: 16,
                        }}
                      >
                        Apply
                      </Text>
                    </Button>
                  </View>
                </View>
              </View>
            </View>
            {/* </View> */}
          </Dialog>

          <DateTimePicker
            date={
              this.state.startDate == ""
                ? new Date()
                : moment(this.state.startDate, "YYYY-MM-DDTHH:mm:ss").toDate()
            }
            isVisible={this.state.start_date_dial}
            onConfirm={(date) => {
              this.setState({
                startDate: moment(date).format("YYYY-MM-DDTHH:mm:ss"),
                start_date_dial: false,
                customTimeDialog: true,
              });
              // this.setState({ start_date_dial: false, })
            }}
            mode="datetime"
            onCancel={() => {
              this.setState({ start_date_dial: false });
            }}
          />

          <DateTimePicker
            date={
              this.state.endDate == ""
                ? new Date()
                : moment(this.state.endDate, "YYYY-MM-DDTHH:mm:ss").toDate()
            }
            isVisible={this.state.end_date_dial}
            mode="datetime"
            onConfirm={(date) => {
              this.setState({
                endDate: moment(date).format("YYYY-MM-DDTHH:mm:ss"),
              });
              this.setState({ end_date_dial: false });
            }}
            onCancel={() => {
              this.setState({ end_date_dial: false });
            }}
          />

          <MapView
            ref={(map) => {
              this.map = map;
            }}
            style={{ flex: 1 }}
            provider={PROVIDER_GOOGLE}
            // customMapStyle={mapStyle}
            // region={this.getMapRegion()}
            mapPadding={{
              top: 70,
              right: 10,
              bottom: 170,
              left: 10,
            }}
            mapType={this.state.isNormal ? "standard" : "hybrid"}
          >
            <Marker coordinate={this.state.coordinate}>
              <View
                style={{
                  width: 40,
                  height: 60,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Image
                  source={require("../imgs/marker_start.png")}
                  style={{ width: 35, height: 55 }}
                  resizeMode="contain"
                />
              </View>
            </Marker>

            {this.print_markers(this, this.state.marker_arr2)}

            <Polyline
              coordinates={this.state.marker_arr}
              strokeColor="#f1c40f" // fallback for when `strokeColors` is not supported by the map-provider
              strokeWidth={4}
            />

            {/* {this.print_markers(this, this.state.marker_arr2)} */}
            {this.state.list_current_loc != null && this.state.enable_list && (
              <Marker
                coordinate={{
                  latitude: parseFloat(this.state.list_current_loc.latitude),
                  longitude: parseFloat(this.state.list_current_loc.longitude),
                }}
              >
                <View
                  style={{
                    width: 40,
                    height: 60,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Image
                    source={require("../imgs/marker_icon.png")}
                    style={{ width: 32, height: 55 }}
                    resizeMode="contain"
                  />
                </View>
              </Marker>
            )}
          </MapView>

          {!this.state.enable_list && (
            <View style={{ position: "absolute", bottom: 0, width: "100%" }}>
              <Image
                source={require("../imgs/gray_grad2.png")}
                style={{ resizeMode: "contain", marginBottom: -4 }}
              ></Image>
              <View style={{ backgroundColor: "#201f1d" }}>
                <ScrollView
                  style={{ paddingTop: 10, paddingBottom: 20 }}
                  horizontal={true}
                >
                  {this.displayPackages(this, this.state.trips)}
                </ScrollView>
              </View>
            </View>
          )}
          {this.state.playSpeed != 0 && (
            <View
              style={{
                position: "absolute",
                top: 50,
                justifyContent: "center",
                alignSelf: "center",
              }}
            >
              <Text
                style={{
                  fontFamily: "f_nxbold",
                  fontSize: 17,
                  color: "blue",
                  marginLeft: 10,
                }}
              >
                Speed: {parseFloat(this.state.playSpeed).toFixed(2)} KM/h
              </Text>
              <Text
                style={{
                  fontFamily: "f_nxbold",
                  fontSize: 17,
                  color: "blue",
                  marginLeft: 10,
                }}
              >
                Time:{" "}
                {moment(
                  Date.parse(this.state.playTime.replace("+0000", "Z")),
                ).format("hh:mm a")}
              </Text>
            </View>
          )}

          {this.state.enable_list && (
            <View
              style={{
                position: "absolute",
                bottom: 0,
                width: "100%",
                height: 400,
              }}
            >
              <Image
                source={require("../imgs/gray_grad2.png")}
                style={{ resizeMode: "contain", marginBottom: -4 }}
              ></Image>

              <View
                style={{ backgroundColor: "#201f1d", height: 390, flex: 1 }}
              >
                <ScrollView style={{ height: 390 }}>
                  {this.printHistoryList(this, this.state.historylist)}
                </ScrollView>
              </View>
            </View>
          )}

          <Button
            style={{
              position: "absolute",
              right: 0,
              bottom: 150,
              alignSelf: "flex-end",
              width: 50,
              height: 50,
              borderRadius: 50,
              marginBottom: 5,
              marginRight: 15,
              backgroundColor: "#ccc",
            }}
            transparent
            onPress={() => {
              if (this.state.marker_arr.length > 0) {
                if (this.state.enable_list) {
                  this.setState({
                    enable_list: false,
                    list_current_loc: null,
                    list_click_index: null,
                  });
                } else {
                  this.setState({
                    enable_list: true,
                  });
                }
              } else {
                // alert('Select trip first')
                Toast.show({ text: "Select trip first" });
              }
            }}
          >
            <Icon as={FontAwesome} name="list-ul" style={{ color: "#000" }} />
          </Button>

          <Button
            style={{
              position: "absolute",
              right: 0,
              bottom: 100,
              alignSelf: "flex-end",
              width: 60,
              height: 60,
              borderRadius: 50,
              marginBottom: 105,
              marginRight: 10,
            }}
            transparent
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
            style={{
              position: "absolute",
              width: 60,
              height: 60,
              borderRadius: 30,
              top: 20,
              left: 0,
            }}
            onPress={() => {
              this.props.navigation.goBack();
            }}
          >
            <Icon as={Ionicons} name="arrow-back" color="white" />
          </Button>

          {/* ioio */}
          <Button
            style={{
              position: "absolute",
              right: 10,
              top: 30,
              alignSelf: "flex-end",
              borderRadius: 10,
              alignItems: "center",
              backgroundColor: "#eee",
            }}
            transparent
            // disabled={this.state.isPlayButtonDisable}
            onPress={() => {
              if (this.state.marker_arr2.length > 0) {
                if (this.state.isplay) {
                  clearInterval(this.state.timerId);
                  this.setState({ isplay: false });
                } else {
                  // this.setState({ index: 0 })
                  id = setInterval(this.moveMarker, 1500);
                  this.setState({ timerId: id, isplay: true });
                  // this.fit(this)
                }
              } else {
                // alert('Nothing to play')
                Toast.show({
                  text: "No Trip Selected For Play",
                  type: "warning",
                  duration: 3000,
                });
              }
            }}
          >
            <Icon
              as={FontAwesome}
              style={{ color: "blue", fontSize: 20 }}
              name={this.state.isplay ? "pause" : "play"}
            ></Icon>
          </Button>

          {/* // For Ios */}
          {this.state.progressVisible && (
            <View
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 0,
                bottom: 0,
                alignItems: "center",
                justifyContent: "center",
                padding: 20,
              }}
            >
              <ActivityIndicator size="large" color="#000" />
            </View>
          )}
        </Box>
        {this.state.customTimeDialog && (
          <View
            style={{
              flex: 1,
              position: "absolute",
              top: 0,
              bottom: 0,
              left: 0,
              right: 0,
              justifyContent: "center",
              alignItems: "center",
              borderRadius: 20,
            }}
          >
            <Card
              style={{
                backgroundColor: "#fff",
                justifyContent: "center",
                alignItems: "center",
                width: "90%",
                height: 180,
                borderRadius: 15,
              }}
            >
              <Text
                style={{
                  color: "#333",
                  fontSize: 18,
                  fontFamily: "f_regular",
                  textAlign: "left",
                }}
              >
                Select Custom Range
              </Text>

              <View
                style={{
                  backgroundColor: "#eee",
                  height: 1,
                  width: "100%",
                  marginTop: 5,
                }}
              />

              {this.state.isCustomSelect ? (
                <View
                  style={{
                    width: "100%",
                    alignItems: "center",
                    justifyContent: "center",
                    paddingLeft: 20,
                    paddingRight: 20,
                    paddingTop: 20,
                  }}
                  flexDirection="row"
                >
                  <Button
                    block
                    transparent
                    style={{ width: "45%" }}
                    onPress={() => {
                      this.setState({
                        start_date_dial: true,
                        customTimeDialog: false,
                      });
                    }}
                  >
                    <Text
                      style={{
                        color: "#000",
                        fontSize: 16,
                        fontFamily: "f_regular",
                        lineHeight: 20,
                        textAlign: "center",
                      }}
                    >
                      {this.state.startDate == ""
                        ? "Start Date"
                        : moment(
                            moment(
                              this.state.startDate,
                              "YYYY-MM-DDTHH:mm:ss",
                            ).toDate(),
                          ).format("DD-MMM hh:mma")}
                    </Text>
                  </Button>
                  <Text
                    style={{
                      width: "10%",
                      textAlign: "center",
                      fontFamily: "f_light",
                    }}
                  >
                    To
                  </Text>
                  <Button
                    transparent
                    block
                    style={{ width: "45%" }}
                    onPress={() => {
                      this.setState({ end_date_dial: true });
                    }}
                  >
                    <Text
                      style={{
                        color: "#000",
                        fontSize: 16,
                        fontFamily: "f_regular",
                        lineHeight: 20,
                        textAlign: "center",
                      }}
                    >
                      {this.state.endDate == ""
                        ? "End Data"
                        : moment(
                            moment(
                              this.state.endDate,
                              "YYYY-MM-DDTHH:mm:ss",
                            ).toDate(),
                          ).format("DD-MMM hh:mma")}
                    </Text>
                  </Button>
                </View>
              ) : (
                <Item
                  picker
                  style={{
                    borderBottomWidth: 0,
                    justifyContent: "center",
                    alignItems: "center",
                    paddingTop: 15,
                    marginLeft: Platform.OS == "ios" ? 10 : 0,
                  }}
                >
                  <Picker
                    mode="dropdown"
                    // style={{ width: '100%', transform: [
                    //     { scaleX: 0.9 },
                    //     { scaleY: 0.9 },
                    //  ] }}
                    style={{
                      width: Platform.OS == "ios" ? "100%" : 0,
                      justifyContent: "space-between",
                    }}
                    textStyle={{ textAlign: "left" }}
                    placeholder="Select Days"
                    placeholderStyle={{ color: "#bfc6ea", fontSize: 2 }}
                    placeholderIconColor="#007aff"
                    selectedValue={this.state.selectDays}
                    onValueChange={(value, i) => {
                      this.setState({ selectDays: value, pickerValue: value });
                    }}
                  >
                    <Picker.Item key="-1" label="Select Days" value="" />
                    <Picker.Item key="1" label="Today" value="1" />
                    <Picker.Item key="2" label="Yesterday" value="2" />
                    <Picker.Item key="3" label="3 Days" value="3" />
                    <Picker.Item key="4" label="4 Days" value="4" />
                    <Picker.Item key="5" label="5 Days" value="5" />
                    <Picker.Item key="6" label="1 Week" value="6" />
                  </Picker>
                </Item>
              )}

              <View style={{ paddingTop: 10, marginLeft: 20 }}>
                <View style={{ flexDirection: "row", width: "100%" }}>
                  <View style={{ width: "60%" }}>
                    <Button
                      transparent
                      style={{
                        width: 100,
                        borderWidth: 1,
                        borderColor: "#707070",
                        borderRadius: 10,
                        justifyContent: "center",
                      }}
                      onPress={() => {
                        this.setState({
                          isCustomSelect: !this.state.isCustomSelect,
                        });
                      }}
                    >
                      {this.state.isCustomSelect ? (
                        <Text
                          style={{
                            fontSize: 15,
                            textAlign: "center",
                            color: "#333",
                            fontFamily: "f_regular",
                          }}
                        >
                          Normal Select
                        </Text>
                      ) : (
                        <Text
                          style={{
                            fontSize: 15,
                            textAlign: "center",
                            color: "#333",
                            fontFamily: "f_regular",
                          }}
                        >
                          Custom Date
                        </Text>
                      )}
                    </Button>
                  </View>
                  <View
                    style={{
                      width: "45%",
                      alignSelf: "flex-end",
                      flexDirection: "row",
                      justifyContent: "flex-end",
                    }}
                  >
                    <Button
                      onPress={() => this.setState({ customTimeDialog: false })}
                      bg="#052a7a"
                      borderColor="#7a8eba"
                      borderWidth={1}
                      rounded="md"
                      h={10}
                      px={6}
                    >
                      <Text
                        style={{
                          color: "#fff",
                          fontFamily: "f_nxbold",
                          fontSize: 16,
                        }}
                      >
                        Cancel
                      </Text>
                    </Button>
                    <Button
                      style={{ marginLeft: 10 }}
                      onPress={() => {
                        var today,
                          yesterday,
                          three_days,
                          four_days,
                          five_days,
                          one_week;
                        var strdate = moment(
                          moment(
                            this.state.startDate,
                            "YYYY-MM-DDTHH:mm:ss",
                          ).toDate(),
                        );
                        var enddate = moment(
                          moment(
                            this.state.endDate,
                            "YYYY-MM-DDTHH:mm:ss",
                          ).toDate(),
                        );

                        var edate = "";
                        if (this.state.endDate == "") {
                          edate = moment().format("YYYY-MM-DDTHH:mm:ss");
                        } else {
                          edate = this.state.endDate;
                        }

                        if (!this.state.isCustomSelect) {
                          if (this.state.selectDays != "") {
                            if (this.state.pickerValue == "1") {
                              var d = new Date();
                              today = moment(d).format("YYYY-MM-DD");

                              var tdate = moment(
                                moment(today, "YYYY-MM-DD 00:00:00").toDate(),
                              );
                              this.getTrips(
                                this,
                                tdate.toISOString(),
                                moment().toISOString(),
                                this.state.deviceId,
                              );
                            } else if (this.state.pickerValue == "2") {
                              var d = new Date();
                              yesterday = moment(moment() - one_day).format(
                                "YYYY-MM-DD",
                              );

                              var tdate = moment(
                                moment(
                                  yesterday,
                                  "YYYY-MM-DD 00:00:00",
                                ).toDate(),
                              );
                              this.getTrips(
                                this,
                                tdate.toISOString(),
                                moment().toISOString(),
                                this.state.deviceId,
                              );

                              console.log(
                                "Yesterday " + yesterday + " endDate" + edate,
                              );
                            } else if (this.state.pickerValue == "3") {
                              three_days = moment(
                                moment() - one_day * 3,
                              ).format("YYYY-MM-DD");

                              var tdate = moment(
                                moment(
                                  three_days,
                                  "YYYY-MM-DD 00:00:00",
                                ).toDate(),
                              );
                              this.getTrips(
                                this,
                                tdate.toISOString(),
                                moment().toISOString(),
                                this.state.deviceId,
                              );

                              console.log(
                                "three_days " + three_days + " endDate" + edate,
                              );
                            } else if (this.state.pickerValue == "4") {
                              let days = moment(moment() - one_day * 4).format(
                                "YYYY-MM-DD",
                              );

                              var tdate = moment(
                                moment(days, "YYYY-MM-DD 00:00:00").toDate(),
                              );
                              this.getTrips(
                                this,
                                tdate.toISOString(),
                                moment().toISOString(),
                                this.state.deviceId,
                              );
                            } else if (this.state.pickerValue == "5") {
                              let days = moment(moment() - one_day * 5).format(
                                "YYYY-MM-DD",
                              );

                              var tdate = moment(
                                moment(days, "YYYY-MM-DD 00:00:00").toDate(),
                              );
                              this.getTrips(
                                this,
                                tdate.toISOString(),
                                moment().toISOString(),
                                this.state.deviceId,
                              );

                              //   console.log('five_days ' + five_days + ' endDate' + edate)
                            } else if (this.state.pickerValue == "6") {
                              let days = moment(moment() - one_day * 7).format(
                                "YYYY-MM-DD",
                              );

                              var tdate = moment(
                                moment(days, "YYYY-MM-DD 00:00:00").toDate(),
                              );
                              this.getTrips(
                                this,
                                tdate.toISOString(),
                                moment().toISOString(),
                                this.state.deviceId,
                              );
                            }
                          }
                        } else {
                          if (Math.abs(strdate.diff(edate, "days")) <= 7) {
                            this.getTrips(
                              this,
                              this.state.startDate + ".000Z",
                              edate + ".000Z",
                              this.state.deviceId,
                            );
                          } else {
                            Toast.show({
                              text: "You can select date with in one week time period",
                              duration: 3000,
                            });
                          }
                        }
                        this.setState({ customTimeDialog: false });
                        console.log("===" + this.state.pickerValue);
                      }}
                      bg="#052a7a"
                      borderColor="#7a8eba"
                      borderWidth={1}
                      rounded="md"
                      h={10}
                      px={6}
                    >
                      <Text
                        style={{
                          color: "#fff",
                          fontFamily: "f_nxbold",
                          fontSize: 16,
                        }}
                      >
                        Apply
                      </Text>
                    </Button>
                  </View>
                </View>
              </View>
            </Card>
          </View>
        )}
      </Box>
    );
  }

  getAddress(ref, lat, lng) {
    // url = "https://api.opencagedata.com/geocode/v1/json?q=" + latlng + "&key=d17716d451e74082944c571c276a5804"

    url =
      "http://185.247.117.68/nominatim/reverse.php?lat=" +
      lat +
      "&lon=" +
      lng +
      "&zoom=18&format=json";
    console.log(url);

    Axios.get(url)
      .then(function (response) {
        console.log(response);

        if (response.data.display_name != null) {
          address = response.data.display_name;
          ref.state.historylist[ref.state.list_click_index]["address"] =
            address;
          ref.setState({ address });
        } else {
          ref.setState({ address: "No Address Found" });
        }

        // old code
        // if (response.data.results.length > 0) {
        //   address = response.data.results[0].formatted
        //   ref.setState({ address })
        //   // alert(address)
        // } else {
        //   ref.setState({ address: 'No Address Found' })
        //   // alert(address)
        // }

        // ref.fit(ref)
      })
      .catch(function (error) {
        console.log(error);
      });
  }

  getDevices(ref) {
    this.setState({ progressVisible: true });

    var myParams =
      "tab=get_device_positions&from_date=2019-04-23 16:02&to_date=2019-04-24 24:02&deviceid=" +
      ref.state.deviceId;
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url = "http://ournotify.com/administration/service.php";
    http.open("POST", url, true);
    http.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    http.onreadystatechange = function () {
      //Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {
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
            "JSON Parse Error in LocationHistory.js",
            e,
            http.response,
          );
          return;
        }

        let list = ojson.result;

        ref.convertResultsToRequestv2(list);
        ref.convertResultsToMarker(ref, list);
        // ref.fit(ref)
      }
    };
    http.send(myParams);
  }

  getStatus(data) {
    let val = "unknown";

    let isMoving = data.ignition && data.motion;

    let isIdle = data.ignition && !data.motion;
    let isParked = !data.ignition && !data.motion;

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
  getTrips(ref, startdate, enddate, deviceId) {
    this.setState({ progressVisible: true });
    // deviceId = '32'
    var myParams =
      "tab=get_trips&from=" +
      startdate +
      "&to=" +
      enddate +
      "&device_id=" +
      deviceId;
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url = "http://ournotify.com/administration/service.php";
    http.open("POST", url, true);
    http.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    http.onreadystatechange = function () {
      //Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {
        ref.setState({ progressVisible: false });
        if (http.response.length != null) {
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
              "JSON Parse Error in LocationHistory.js",
              e,
              http.response,
            );
            return;
          }

          let temp = [{ deviceId: -1 }];
          ojson.map((d) => {
            temp.push(d);
          });
          if (ojson.length < 1) {
            // alert('No Data found')
            Toast.show({
              text: "No Data found",
              type: "warning",
              duration: 3000,
            });
            ojson.push();
          }
          // list = ojson.;
          ref.setState({ trips: temp });
          console.log("Local history: response =>" + http.response);
        } else {
          ref.setState({ trips: null });
        }
      }
    };
    http.send(myParams);
  }

  getRoute(ref, startdate, enddate, deviceId) {
    this.setState({ progressVisible: true });
    // deviceId = '32'
    var myParams =
      "tab=get_route&from=" +
      startdate +
      "&to=" +
      enddate +
      "&device_id=" +
      deviceId;
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url = "http://ournotify.com/administration/service.php";
    http.open("POST", url, true);
    http.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    http.onreadystatechange = function () {
      //Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {
        console.log("---------" + http.response);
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
            "JSON Parse Error in LocationHistory.js",
            e,
            http.response,
          );
          return;
        }
        ref.setState({ historylist: ojson });
        ref.convertResultsToMarker(ref, ojson);
        ref.convertResultsToRequestv2(ojson);
      }
    };
    http.send(myParams);
  }

  getAvSpeed(list) {
    let count = 0;
    let speedTotal = 0;
    list.map(function (item) {
      count++;
      speedTotal += parseFloat(item.speed == "" ? 0 : item.speed);
    });

    return parseFloat(speedTotal / count).toFixed(2);
  }
  getTotalMilage(list) {
    let count = 0;
    let total = 0;
    list.map(function (item) {
      count++;
      total += parseFloat(item.attributes.distance);
    });

    return parseFloat(total / 1000).toFixed(2);
  }

  convertResultsToMarker(ref, results) {
    let latlngs = [];
    if (results.length > 0) {
      let first = {
        latitude: parseFloat(results[0].latitude),
        longitude: parseFloat(results[0].longitude),
      };
      let last = {
        latitude: parseFloat(results[results.length - 1].latitude),
        longitude: parseFloat(results[results.length - 1].longitude),
      };
      latlngs.push({
        title: "Fisrt",
        cords: first,
      });
      latlngs.push({
        title: "Last",
        cords: last,
      });
    }
    results.map((result) => {
      // latlngs.push(result.geometry.location);
      let oth = {
        latitude: parseFloat(result.latitude),
        longitude: parseFloat(result.longitude),
      };
      latlngs.push({
        title: "",
        cords: oth,
      });
    });
    this.setState({
      marker_arr2: latlngs,
    });
  }
  print_markers(ref, list) {
    return list.map((m, i) => {
      // if (i == 0) {

      //   return <MapView.Marker
      //     coordinate={m.cords}
      //     title={m.title}
      //     key={`marker-${i}`}
      //     image={require('../imgs/marker_start.png')}
      //   >

      //     {/* {check ? <View ><Image style={{ resizeMode: 'center', height: 30, width: 30 }} source={require('../imgs/marker_cheked.png')} /></View> : <View><Image style={{ resizeMode: 'center', height: 30, width: 30 }} source={require('../imgs/marker_un_cheked.png')} /></View>} */}
      //     {/* {check ? <View ><Image style={{ resizeMode: 'contain', height: 40, width: 40 }} source={require('../imgs/marker_cheked.png')} /></View> : <View><Image style={{ resizeMode: 'contain', height: 40, width: 40 }} source={require('../imgs/marker_un_cheked.png')} /></View>} */}

      //   </MapView.Marker>
      // } else
      if (i == list.length - 1) {
        return (
          <Marker
            coordinate={{
              latitude: parseFloat(m.cords.latitude),
              longitude: parseFloat(m.cords.longitude),
            }}
            title={"End Location"}
            key={`marker-${i}`}
          >
            <View
              style={{
                width: 40,
                height: 60,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Image
                source={require("../imgs/marker_end.png")}
                style={{ width: 35, height: 55 }}
                resizeMode="contain"
              />
            </View>
          </Marker>
        );
      }
      // else{
      //   return <MapView.Marker
      //   coordinate={m.cords}
      //   title={m.title}
      //   key={`marker-${i}`}

      // >
      // <View>
      //    <Image style={{width:7,height:7,resizeMode:'contain'}} source={require('../imgs/ico_circle.png')}></Image>
      //    </View>
      //   {/* {check ? <View ><Image style={{ resizeMode: 'center', height: 30, width: 30 }} source={require('../imgs/marker_cheked.png')} /></View> : <View><Image style={{ resizeMode: 'center', height: 30, width: 30 }} source={require('../imgs/marker_un_cheked.png')} /></View>} */}
      //   {/* {check ? <View ><Image style={{ resizeMode: 'contain', height: 40, width: 40 }} source={require('../imgs/marker_cheked.png')} /></View> : <View><Image style={{ resizeMode: 'contain', height: 40, width: 40 }} source={require('../imgs/marker_un_cheked.png')} /></View>} */}

      // </MapView.Marker>
      // }
    });
  }
  convertResultsToRequestv2(results) {
    let latlngs = [];

    results.map((result) => {
      // latlngs.push(result.geometry.location);
      // if (parseInt(result.latitude) > 0 && parseInt(result.longitude) > 0) {
      latlngs.push({
        latitude: parseFloat(result.latitude),
        longitude: parseFloat(result.longitude),
      });
      //}
    });

    this.setState({
      marker_arr: latlngs,
      coordinate: {
        latitude: latlngs[0].latitude,
        longitude: latlngs[0].longitude,
      },
    });

    //  id = setInterval(this.moveMarker, 1500)
    // this.setState({timerId: id, isPlayButtonDisable: false})

    // console.log(JSON.stringify(latlngs));
    // this.createMarkerArray(latlngs)
    this.fit(this);
    this.setState({ isPlayButtonDisable: false });
  }
  fit(ref) {
    setTimeout(function () {
      //Put All Your Code Here, Which You Want To Execute After Some Delay Time.
      if (ref.map != null) {
        ref.map.fitToElements(true);
      }
    }, 500);
  }
  printHistoryList(ref, list) {
    // aaa
    return list.map((item, index) => {
      var address = null;
      if (index == this.state.list_click_index) {
        address = this.state.address;
      }

      return (
        <TouchableOpacity
          key={index}
          onPress={() => {
            this.setState({
              list_current_loc: item,
              list_click_index: index,
              address: null,
            });
            this.getAddress(this, item.latitude, item.longitude);
            //  alert(JSON.stringify(item.serverTime))
          }}
        >
          <View
            style={{
              paddingLeft: 10,
              paddingRight: 10,
              backgroundColor: "#2e2b28",
              margin: 5,
              borderRadius: 7,
              paddingTop: 7,
              paddingBottom: 7,
            }}
          >
            <Text
              style={{ fontFamily: "f_nxbold", fontsize: 18, color: "#fff" }}
            >
              {item.address == null ? "Click to see address" : item.address}
            </Text>
            <Text
              style={{ color: "#fff", fontSize: 12, fontFamily: "f_light" }}
            >
              Status: {this.getStatus(item.attributes)}
            </Text>
            <Text
              style={{ color: "#fff", fontSize: 12, fontFamily: "f_light" }}
            >
              Speed:{parseFloat(item.speed).toFixed(2)} KM/H
            </Text>

            <Text
              style={{ fontFamily: "f_nxlight", fontSize: 12, color: "#fff" }}
            >
              Time: {moment(item.serverTime).format("DD-MMM-YYYY hh:mm a")}{" "}
            </Text>
            {index == this.state.list_click_index && address == null && (
              <ActivityIndicator
                style={{ position: "absolute", right: 10, top: 10 }}
              />
            )}
          </View>
        </TouchableOpacity>
      );
    });
  }

  displayPackages(ref, list) {
    if (list == null) return;

    return list.map((item, index) => {
      console.log("index =====>" + index + " :" + JSON.stringify(item));

      return (
        <View
          key={index}
          style={{
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 7,
            height: 130,
          }}
        >
          <TouchableOpacity
            onPress={() => {
              if (this.state.isplay) {
                clearInterval(this.state.timerId);
                this.setState({
                  isplay: false,
                  playSpeed: 0,
                  playTime: "00:00",
                });
              }

              if (index == 0) {
                ref.setState({ customTimeDialog: !ref.state.customTimeDialog });
              } else {
                parseST = Date.parse(item.startTime.replace("+0000", "Z"));
                parseET = Date.parse(item.startTime.replace("+0000", "Z"));

                st = moment(parseST).format("YYYY-MM-DD hh:mm:ss");
                et = moment(parseET).format("YYYY-MM-DD hh:mm:ss");

                // st = moment(moment(item.startTime, 'YYYY-MM-DDTHH:mm:ss.000+0000').toDate()).format('YYYY-MM-DD HH:mm:ss')
                // et = moment(moment(item.endTime, 'YYYY-MM-DDTHH:mm:ss.000+0000').toDate()).format('YYYY-MM-DD HH:mm:ss')

                ref.getRoute(
                  this,
                  item.startTime.replace("+0000", "Z"),
                  item.endTime.replace("+0000", "Z"),
                  this.state.deviceId,
                );
              }
            }}
          >
            {index == 0 && (
              <View
                style={{
                  paddingLeft: 40,
                  paddingRight: 40,
                  paddingTop: 15,
                  paddingBottom: 15,
                  backgroundColor: "#ffc239",
                  margin: 10,
                  borderRadius: 10,
                }}
              >
                <Text
                  style={{
                    color: "#000",
                    fontSize: 20,
                    fontFamily: "f_nxbold",
                  }}
                >
                  Custom
                </Text>
                <View
                  style={{
                    backgroundColor: "#000",
                    height: 3,
                    width: 35,
                    borderRadius: 30,
                    marginTop: 0,
                    marginBottom: 5,
                  }}
                >
                  <View />
                </View>
                <Text
                  style={{
                    color: "#000",
                    fontSize: 12,
                    fontFamily: "f_nxlight",
                  }}
                >
                  Click here to set your {"\n"}custom date and time{" "}
                </Text>
              </View>
            )}
            {index != 0 && (
              <View
                style={{
                  paddingLeft: 40,
                  paddingRight: 40,
                  paddingTop: 15,
                  paddingBottom: 15,
                  backgroundColor: "#2e2b28",
                  margin: 10,
                  borderRadius: 10,
                }}
              >
                <Text
                  style={{
                    color: "#fff",
                    fontSize: 12,
                    fontFamily: "f_nxlight",
                    alignSelf: "flex-end",
                  }}
                >
                  {" "}
                  {moment(
                    moment(
                      item.startTime,
                      "YYYY-MM-DDTHH:mm:ss.000+0000",
                    ).toDate(),
                  ).format("DD-MMM-YYYY")}{" "}
                </Text>

                <Text
                  style={{
                    color: "#fff",
                    fontSize: 20,
                    fontFamily: "f_nxbold",
                  }}
                >
                  Mileage{" "}
                  {parseFloat(Math.abs(item.distance / 1000)).toFixed(2)} KM
                </Text>
                <View
                  style={{
                    backgroundColor: "#fff",
                    height: 3,
                    width: 35,
                    borderRadius: 30,
                    marginTop: 0,
                    marginBottom: 5,
                  }}
                >
                  <View />
                </View>

                {/* <Text style={{ color: '#fff', fontSize: 12, fontFamily: 'f_nxlight' }}>Start Time: {moment(moment(item.startTime, 'YYYY-MM-DDTHH:mm:ss.000+0000').toDate()).format('hh:mm a ')} </Text>
              <Text style={{ color: '#fff', fontSize: 12, fontFamily: 'f_nxlight' }}>End Time: {moment(moment(item.endTime, 'YYYY-MM-DDTHH:mm:ss.000+0000').toDate()).format('hh:mm a ')} </Text> */}

                <Text
                  style={{
                    color: "#fff",
                    fontSize: 12,
                    fontFamily: "f_nxlight",
                  }}
                >
                  Start Time:{" "}
                  {moment(
                    Date.parse(item.startTime.replace("+0000", "Z")),
                  ).format("hh:mm a")}
                </Text>
                <Text
                  style={{
                    color: "#fff",
                    fontSize: 12,
                    fontFamily: "f_nxlight",
                  }}
                >
                  End Time:{" "}
                  {moment(
                    Date.parse(item.endTime.replace("+0000", "Z")),
                  ).format("hh:mm a")}{" "}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      );
    });
  }
}

ShowAllDevices.propTypes = {
  provider: ProviderPropType,
};
