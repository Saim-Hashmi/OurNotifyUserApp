import { Component } from "react";
import {
  Text,
  View,
  Image,
  ActivityIndicator,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  Alert,
  FlatList,
} from "react-native";
import FontAwesome from "@expo/vector-icons/FontAwesome";

import { Icon, Button, Box, HStack, Toast } from "native-base";
import Ionicons from "@expo/vector-icons/Ionicons";
import AsyncStorage from "@react-native-async-storage/async-storage";
const width = Dimensions.get("window").width;
import MapView, { Marker, Polyline, AnimatedRegion } from "react-native-maps";
import { Animated } from "react-native";
import DateTimePicker from "react-native-modal-datetime-picker";
import moment from "moment";
import { Dialog } from "react-native-simple-dialogs";
import AnimatedPolyline from "../components/AnimatedPolyline";

export default class LocationHistoryOld extends Component {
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
      isNormal: true,
      marker_arr: [],
      marker_arr2: [],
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
      historyArray: [
        { date: "Today", milage: "0.0", avspeed: "0" },
        { date: second, milage: "0.0", avspeed: "0" },
        { date: third, milage: "0.0", avspeed: "0" },
        { date: "Custom", milage: "0.0", avspeed: "0" },
      ],
      firstHistory: [],
      secondHistory: [],
      thirdHistory: [],
      index: 0,
      latitude: 0,
      longitude: 0,
      isplay: false,
      timerId: null,
      coordinate: new AnimatedRegion({
        latitude: 0,
        longitude: 0,
        latitudeDelta: 0.1,
        longitudeDelta: 0.1,
      }),
      playSpeed: 0,
      playTime: "",
      showInfoList: false,
    };
  }

  UNSAFE_componentWillMount() {
    AsyncStorage.getItem("selected_device").then((val) => {
      if (val) {
        let json = JSON.parse(val);
        const deviceId = json.device_id || json.id; // Corrected to handle fallbacks
        this.setState({ deviceId: deviceId });

        var t = moment();
        var oneday = 1000 * 60 * 60 * 24;
        // yyyy-MM-dd'T'HH:mm:ss
        const ds1 = moment(t).format("YYYY-MM-DD 00:00:00");
        const de1 = moment(t).format("YYYY-MM-DD 23:59:59"); // Changed to end of day for consistency

        const ds2 = moment(t - oneday * 1).format("YYYY-MM-DD 00:00:00");
        const de2 = moment(t - oneday * 1).format("YYYY-MM-DD 23:59:59");

        const ds3 = moment(t - oneday * 2).format("YYYY-MM-DD 00:00:00");
        const de3 = moment(t - oneday * 2).format("YYYY-MM-DD 23:59:59");

        console.log("Device ID used for history:", deviceId);
        console.log("Today Range:", ds1, "to", de1);
        console.log("Yesterday Range:", ds2, "to", de2);

        this.getTodayaData(this, 0, ds1, de1, deviceId);
        this.getTodayaData(this, 1, ds2, de2, deviceId);
        this.getTodayaData(this, 2, ds3, de3, deviceId);
      }
    });
  }

  moveMarker = () => {
    const arr = this.state.marker_arr2;
    const index = this.state.index;
    if (index < arr.length) {
      const loc = arr[index].cords;

      this.animate(loc);

      this.setState({
        index: index + 1,
        latitude: loc.latitude,
        longitude: loc.longitude,
        playSpeed: arr[index].speed !== undefined ? arr[index].speed : 0,
        playTime: arr[index].fullTime || "",
      });
    } else {
      clearInterval(this.state.timerId);
      this.setState({ isplay: false, index: 0, playSpeed: 0, playTime: "" });
    }
  };

  animate(latlng) {
    const { coordinate } = this.state;
    const newCoordinate = {
      latitude: latlng.latitude,
      longitude: latlng.longitude,
    };

    if (coordinate && coordinate.timing) {
      coordinate
        .timing({
          ...newCoordinate,
          duration: 300,
          useNativeDriver: false,
        })
        .start();
    }

    if (this.map) {
      this.map.animateToRegion(
        {
          ...newCoordinate,
          latitudeDelta: 0.005,
          longitudeDelta: 0.005,
        },
        300,
      );
    }
  }

  render() {
    var t = moment();
    let ds1 = moment(t).format("YYYY-MM-DD'T'HH:mm:ss");
    console.log(ds1);

    return (
      <Box safeArea flex={1} bg="#052a7a">
        <Dialog
          visible={this.state.customTimeDialog}
          onTouchOutside={() => this.setState({ customTimeDialog: false })}
        >
          <View style={{ backgroundColor: "#fff", borderRadius: 10 }}>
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

              <HStack
                space={4}
                alignItems="center"
                justifyContent="center"
                px={4}
                pt={4}
              >
                <Button
                  variant="unstyled"
                  flex={1}
                  onPress={() => this.setState({ start_date_dial: true })}
                >
                  <Text
                    style={{
                      color: "#000",
                      fontSize: 16,
                      fontFamily: "f_regular",
                      textAlign: "center",
                    }}
                  >
                    {moment(this.state.startDate, "YYYY-MM-DD HH:mm:ss").format(
                      "DD-MMM hh:mma",
                    )}
                  </Text>
                </Button>
                <Text style={{ fontFamily: "f_light" }}>To</Text>
                <Button
                  variant="unstyled"
                  flex={1}
                  onPress={() => this.setState({ end_date_dial: true })}
                >
                  <Text
                    style={{
                      color: "#000",
                      fontSize: 16,
                      fontFamily: "f_regular",
                      textAlign: "center",
                    }}
                  >
                    {moment(this.state.endDate, "YYYY-MM-DD HH:mm:ss").format(
                      "DD-MMM hh:mma",
                    )}
                  </Text>
                </Button>
              </HStack>

              <View>
                <View
                  flexDirection="row"
                  style={{ alignSelf: "flex-end", paddingRight: 20 }}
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
                        fontSize: 16,
                        color: "#fff",
                        fontFamily: "f_nxbold",
                      }}
                    >
                      Cancel
                    </Text>
                  </Button>
                  <Button
                    style={{ marginLeft: 10 }}
                    onPress={() => {
                      this.setState({ customTimeDialog: false });
                      this.getTodayaData(
                        this,
                        3,
                        this.state.startDate,
                        this.state.endDate,
                        this.state.deviceId,
                      );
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
                        fontSize: 16,
                        color: "#fff",
                        fontFamily: "f_nxbold",
                      }}
                    >
                      Apply
                    </Text>
                  </Button>
                </View>
              </View>
            </View>
          </View>
        </Dialog>
        <DateTimePicker
          date={
            this.state.startDate == ""
              ? new Date()
              : moment(this.state.startDate, "YYYY-MM-DD HH:mm:ss").toDate()
          }
          isVisible={this.state.start_date_dial}
          onConfirm={(date) => {
            this.setState({
              startDate: moment(date).format("YYYY-MM-DD HH:mm:ss"),
            });
            this.setState({ start_date_dial: false });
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
              : moment(this.state.endDate, "YYYY-MM-DD HH:mm:ss").toDate()
          }
          isVisible={this.state.end_date_dial}
          mode="datetime"
          onConfirm={(date) => {
            this.setState({
              endDate: moment(date).format("YYYY-MM-DD HH:mm:ss"),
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
          mapPadding={{
            top: 70,
            right: 10,
            bottom: 170,
            left: 10,
          }}
          mapType={this.state.isNormal ? "standard" : "hybrid"}
          // region={{
          //   latitude: 37.8025259,
          //   longitude: -122.4351431,
          //   latitudeDelta: 0.0922,
          //   longitudeDelta: 0.0421,
          // }}
        >
          <Polyline
            coordinates={this.state.marker_arr}
            strokeColor="#f1c40f" // fallback for when `strokeColors` is not supported by the map-provider
            strokeColors={[
              "#7F0000",
              "#00000000", // no color, creates a "long" gradient between the previous and next coordinate
              "#B24112",
              "#E5845C",
              "#238C23",
              "#7F0000",
            ]}
            strokeWidth={2}
          />
          {this.state.marker_arr.length > 0 && (
            <Marker.Animated coordinate={this.state.coordinate}>
              <Image
                source={require("../imgs/marker_icon.png")}
                style={{ width: 35, height: 35, resizeMode: "contain" }}
              />
            </Marker.Animated>
          )}

          {this.print_markers(this, this.state.marker_arr2)}
        </MapView>
        {this.state.isplay && (
          <View
            style={{
              position: "absolute",
              top: 40,
              width: "100%",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <View
              style={{
                backgroundColor: "transparent",
                borderRadius: 10,
                padding: 5,
              }}
            >
              <Text
                style={{
                  color: "blue",
                  fontSize: 22,
                  fontFamily: "f_nxbold",
                  textAlign: "center",
                }}
              >
                Speed: {this.state.playSpeed} KM/h
              </Text>
              <Text
                style={{
                  color: "blue",
                  fontSize: 22,
                  fontFamily: "f_nxbold",
                  textAlign: "center",
                }}
              >
                Time: {this.state.playTime}
              </Text>
            </View>
          </View>
        )}

        <View style={{ position: "absolute", bottom: 0, width: "100%" }}>
          <Image
            source={require("../imgs/gray_grad2.png")}
            style={{ resizeMode: "contain", marginBottom: -4 }}
          ></Image>
          <View style={{ backgroundColor: "#201f1d" }}>
            <ScrollView
              style={{ paddingTop: 50, paddingBottom: 20 }}
              horizontal={true}
            >
              {this.displayPackages(this, this.state.historyArray)}
            </ScrollView>
          </View>
        </View>

        <Button
          variant="unstyled"
          position="absolute"
          right={2}
          bottom={240}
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

        <Button
          variant="unstyled"
          position="absolute"
          right={28}
          bottom={200}
          style={{
            backgroundColor: "white",
            borderRadius: 25,
            width: 45,
            height: 45,
            justifyContent: "center",
            alignItems: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 5,
          }}
          onPress={() => {
            this.setState({ showInfoList: !this.state.showInfoList });
          }}
        >
          <Icon as={Ionicons} name="menu" color="black" size="md" />
        </Button>

        <Button
          variant="unstyled"
          position="absolute"
          top={5}
          left={2}
          onPress={() => {
            this.props.navigation.goBack();
          }}
        >
          <Icon as={Ionicons} name="arrow-back" color="white" />
        </Button>

        <Button
          variant="unstyled"
          style={{
            position: "absolute",
            right: 20,
            top: 60,
            width: 45,
            height: 45,
            // borderRadius: 25,
            zIndex: 9999,
            // elevation: 1,
            justifyContent: "center",
            alignItems: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
          }}
          onPress={() => {
            if (this.state.marker_arr2.length > 0) {
              if (this.state.isplay) {
                clearInterval(this.state.timerId);
                this.setState({ isplay: false });
              } else {
                // this.setState({ index: 0 })
                const id = setInterval(this.moveMarker, 300);
                this.setState({ timerId: id, isplay: true });
                // this.fit(this)
              }
            } else {
              // alert('Nothing to play')
              Toast.show({
                title: "No Trip Selected For Play",
                status: "warning",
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
        {this.renderInfoCards(this, this.state.marker_arr2)}
      </Box>
    );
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
            "JSON Parse Error in LocationHistoryOld.js",
            e,
            http.response,
          );
          return;
        }

        let list = ojson.result;

        //  ref.setState({list})
        ref.convertResultsToRequestv2(list);
        ref.convertResultsToMarker(ref, list);
        ref.fit(ref);
      }
    };
    http.send(myParams);
  }

  getTodayaData(ref, index, startdate, enddate, deviceId) {
    if (index == 3) {
      this.setState({ isCustomLoaded: false });
    }

    var myParams =
      "tab=get_route&from=" +
      encodeURIComponent(moment(startdate).toISOString()) +
      "&to=" +
      encodeURIComponent(moment(enddate).toISOString()) +
      "&device_id=" +
      deviceId;
    console.log("myParams for cards\n", myParams);
    var http = new XMLHttpRequest();
    var url = "http://ournotify.com/administration/service.php";
    http.open("POST", url, true);
    http.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    http.onreadystatechange = function () {
      //Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {
        //   console.log(http.response);

        let __res = http.response;
        if (
          typeof __res === "string" &&
          !__res.trim().startsWith("{") &&
          !__res.trim().startsWith("[")
        ) {
          let __start = __res.indexOf("{");
          if (__start === -1) __start = __res.indexOf("["); // Added check for array start

          let __end = __res.lastIndexOf("}");
          if (__end === -1) __end = __res.lastIndexOf("]"); // Added check for array end

          if (__start > -1 && __end > -1) {
            __res = __res.substring(__start, __end + 1);
          }
        }
        let ojson;
        try {
          ojson = JSON.parse(__res);
        } catch (e) {
          console.warn(
            "JSON Parse Error in LocationHistoryOld.js",
            e,
            http.response,
          );
          return;
        }

        const list = ojson; // get_route returns a raw array

        if (index == 0) {
          let speed = ref.getAvSpeed(list);
          ref.setState((prevState) => {
            const newHisArray = [...prevState.historyArray];
            newHisArray[0] = {
              ...newHisArray[0],
              avspeed: speed != "NaN" ? speed : "0",
              milage: ref.getTotalMilage(list),
            };
            return {
              firstHistory: list,
              historyArray: newHisArray,
              isFirstLoaded: true,
            };
          });
          ref.convertResultsToRequestv2(list);
          ref.convertResultsToMarker(ref, list);
          ref.fit(ref);
        }
        if (index == 1) {
          let speed = ref.getAvSpeed(list);
          ref.setState((prevState) => {
            const newHisArray = [...prevState.historyArray];
            newHisArray[1] = {
              ...newHisArray[1],
              avspeed: speed != "NaN" ? speed : "0",
              milage: ref.getTotalMilage(list),
            };
            return {
              secondHistory: list,
              historyArray: newHisArray,
              isSecondLoaded: true,
            };
          });
        }
        if (index == 2) {
          let speed = ref.getAvSpeed(list);
          ref.setState((prevState) => {
            const newHisArray = [...prevState.historyArray];
            newHisArray[2] = {
              ...newHisArray[2],
              avspeed: speed != "NaN" ? speed : "0",
              milage: ref.getTotalMilage(list),
            };
            return {
              thirdHistory: list,
              historyArray: newHisArray,
              isThirdLoaded: true,
            };
          });
        }
        if (index == 3) {
          let speed = ref.getAvSpeed(list);
          ref.setState((prevState) => {
            const newHisArray = [...prevState.historyArray];
            newHisArray[3] = {
              ...newHisArray[3],
              avspeed: speed != "NaN" ? speed : "0",
              milage: ref.getTotalMilage(list),
            };
            return {
              customHistoryHistory: list,
              historyArray: newHisArray,
              isCustomLoaded: true,
            };
          });
          ref.convertResultsToRequestv2(list);
          ref.convertResultsToMarker(ref, list);
          ref.fit(ref);
        }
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
    console.log(parseFloat(speedTotal / count));

    return parseFloat(speedTotal / count).toFixed(2);
  }
  getTotalMilage(list) {
    let count = 0;
    let total = 0;
    list.map(function (item) {
      count++;
      total += parseFloat(item.attributes.distance);
    });
    console.log("Milage: " + parseFloat(total));

    return parseFloat(total / 1000).toFixed(2);
  }

  convertResultsToMarker(ref, results) {
    const latlngs = [];
    if (results.length > 0) {
      results.map((result, index) => {
        let oth = {
          latitude: parseFloat(result.latitude),
          longitude: parseFloat(result.longitude),
        };
        latlngs.push({
          title:
            index === 0 ? "Fisrt" : index === results.length - 1 ? "Last" : "",
          cords: oth,
          speed: Math.round(parseFloat(result.speed || 0)),
          shortTime: moment(result.serverTime || result.deviceTime).format(
            "hh:mm a",
          ),
          fullTime: moment(result.serverTime || result.deviceTime).format(
            "DD-MMM-YYYY hh:mm a",
          ),
          attributes: result.attributes,
        });
      });
    }
    this.setState({
      marker_arr2: latlngs,
      index: 0,
    });
    ref.fit(ref);
    console.log(JSON.stringify(latlngs));
  }
  print_markers(ref, list) {
    return list.map((m, i) => {
      if (i == 0) {
        return (
          <Marker
            coordinate={m.cords}
            title={m.title}
            key={`marker-${i}`}
            anchor={{ x: 0.5, y: 1 }}
          >
            <Image
              source={require("../imgs/marker_start.png")}
              style={{ width: 35, height: 35, resizeMode: "center" }}
            />
          </Marker>
        );
      } else if (i == list.length - 1) {
        return (
          <Marker
            coordinate={m.cords}
            title={m.title}
            key={`marker-${i}`}
            anchor={{ x: 0.5, y: 1 }}
          >
            <Image
              source={require("../imgs/marker_end.png")}
              style={{ width: 35, height: 35, resizeMode: "center" }}
            />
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
    const latlngs = [];
    results.map((result) => {
      // latlngs.push(result.geometry.location);
      latlngs.push({
        latitude: parseFloat(result.latitude),
        longitude: parseFloat(result.longitude),
      });
    });
    this.setState({
      marker_arr: latlngs,
    });
    if (latlngs.length > 0) {
      if (this.state.coordinate && this.state.coordinate.setValue) {
        this.state.coordinate.setValue(latlngs[0]);
      }
      this.setState({
        latitude: latlngs[0].latitude,
        longitude: latlngs[0].longitude,
      });
    }
    // console.log(JSON.stringify(latlngs));
    // this.createMarkerArray(latlngs)
  }
  fit(ref) {
    setTimeout(function () {
      //Put All Your Code Here, Which You Want To Execute After Some Delay Time.
      if (ref.map != null) {
        ref.map.fitToElements(true);
      }
    }, 200);
  }
  displayPackages(ref, list) {
    return list.map((item, index) => {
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
              if (index == 0) {
                ref.convertResultsToRequestv2(ref.state.firstHistory);
                ref.convertResultsToMarker(ref, ref.state.firstHistory);
                ref.fit(ref);
              }
              if (index == 1) {
                ref.convertResultsToRequestv2(ref.state.secondHistory);
                ref.convertResultsToMarker(ref, ref.state.secondHistory);
                ref.fit(ref);
              }
              if (index == 2) {
                ref.convertResultsToRequestv2(ref.state.thirdHistory);
                ref.convertResultsToMarker(ref, ref.state.thirdHistory);
                ref.fit(ref);
              }
              if (index == 3) {
                if (ref.state.customHistoryHistory != null) {
                  ref.convertResultsToRequestv2(ref.state.customHistoryHistory);
                  ref.convertResultsToMarker(
                    ref,
                    ref.state.customHistoryHistory,
                  );
                  ref.fit(ref);
                } else {
                  ref.setState({ customTimeDialog: true });
                }
              }
            }}
          >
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
                style={{ color: "#fff", fontSize: 20, fontFamily: "f_bold" }}
              >
                {item.date}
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

              {index == 0 && ref.state.isFirstLoaded && (
                <View>
                  <Text
                    style={{
                      color: "#fff",
                      fontSize: 13,
                      fontFamily: "f_light",
                      marginTop: -3,
                    }}
                  >
                    Milage: {item.milage} KM{" "}
                  </Text>
                  <Text
                    style={{
                      color: "#fff",
                      fontSize: 13,
                      fontFamily: "f_light",
                      marginTop: -3,
                    }}
                  >
                    Speed: {item.avspeed} KM/H
                  </Text>
                </View>
              )}
              {index == 0 && !ref.state.isFirstLoaded && (
                <View>
                  <ActivityIndicator />
                </View>
              )}
              {index == 1 && !ref.state.isSecondLoaded && (
                <View>
                  <ActivityIndicator />
                </View>
              )}
              {index == 2 && !ref.state.isThirdLoaded && (
                <View>
                  <ActivityIndicator />
                </View>
              )}

              {index == 1 && ref.state.isSecondLoaded && (
                <View>
                  <Text
                    style={{
                      color: "#fff",
                      fontSize: 13,
                      fontFamily: "f_light",
                      marginTop: -3,
                    }}
                  >
                    Milage: {item.milage} KM{" "}
                  </Text>
                  <Text
                    style={{
                      color: "#fff",
                      fontSize: 13,
                      fontFamily: "f_light",
                      marginTop: -3,
                    }}
                  >
                    Speed: {item.avspeed} KM/H
                  </Text>
                </View>
              )}
              {index == 2 && ref.state.isThirdLoaded && (
                <View>
                  <Text
                    style={{
                      color: "#fff",
                      fontSize: 13,
                      fontFamily: "f_light",
                      marginTop: -3,
                    }}
                  >
                    Milage: {item.milage} KM{" "}
                  </Text>
                  <Text
                    style={{
                      color: "#fff",
                      fontSize: 13,
                      fontFamily: "f_light",
                      marginTop: -3,
                    }}
                  >
                    Speed: {item.avspeed} KM/H
                  </Text>
                </View>
              )}
              {index == 3 && !ref.state.isCustomLoaded && (
                <View>
                  <ActivityIndicator />
                </View>
              )}

              {index == 3 && ref.state.isCustomLoaded && (
                <View>
                  <Text
                    style={{
                      color: "#fff",
                      fontSize: 13,
                      fontFamily: "f_light",
                      marginTop: -3,
                    }}
                  >
                    Milage: {item.milage} KM{" "}
                  </Text>
                  <Text
                    style={{
                      color: "#fff",
                      fontSize: 13,
                      fontFamily: "f_light",
                      marginTop: -3,
                    }}
                  >
                    Speed: {item.avspeed} KM/H
                  </Text>
                </View>
              )}
              {index == 3 && ref.state.customHistoryHistory != null && (
                <TouchableOpacity
                  onPress={() => {
                    const hisArray = ref.state.historyArray;
                    hisArray[3].avspeed = "0";
                    hisArray[3].milage = "0";

                    ref.setState({
                      customHistoryHistory: null,
                      historyArray: hisArray,
                    });
                  }}
                  style={{
                    position: "absolute",
                    right: 0,
                    top: 0,
                    paddingRight: 20,
                    paddingTop: 25,
                  }}
                >
                  <Icon
                    as={Ionicons}
                    name="close-circle"
                    style={{ color: "#fff", fontSize: 20 }}
                  />
                </TouchableOpacity>
              )}
            </View>
          </TouchableOpacity>
        </View>
      );
    });
  }

  getStatus(item) {
    let val = "unknown";
    const data = item.attributes || {};
    let isMoving = data.ignition && data.motion;
    let isIdle = data.ignition && !data.motion;
    let isParked = !data.ignition && !data.motion;

    if (isMoving) {
      val = "Moving";
    } else if (isIdle) {
      val = "Idle";
    } else if (isParked) {
      val = "Parked";
    } else if (parseFloat(item.speed) > 0) {
      val = "Moving";
    }

    return val;
  }

  jumpToPoint(item, index) {
    if (this.state.isplay) {
      clearInterval(this.state.timerId);
    }

    const newCoord = {
      latitude: item.cords.latitude,
      longitude: item.cords.longitude,
    };

    // Instant update of marker
    this.state.coordinate.setValue(newCoord);

    // Instant update of map camera
    if (this.map) {
      this.map.animateToRegion(
        {
          ...newCoord,
          latitudeDelta: 0.005,
          longitudeDelta: 0.005,
        },
        0,
      );
    }

    // Update state to match selected point
    this.setState({
      isplay: false,
      index: index + 1,
      latitude: newCoord.latitude,
      longitude: newCoord.longitude,
      playSpeed: item.speed,
      playTime: item.fullTime,
    });
  }

  renderInfoCards(ref, list) {
    if (!this.state.showInfoList) return null;

    return (
      <View
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: 380,
          backgroundColor: "#201f1d",
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          paddingTop: 10,
          zIndex: 1000,
        }}
      >
        <View
          style={{
            alignSelf: "center",
            width: 40,
            height: 5,
            backgroundColor: "#555",
            borderRadius: 3,
            marginBottom: 10,
          }}
        />
        <FlatList
          data={list}
          keyExtractor={(item, index) => index.toString()}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={5}
          contentContainerStyle={{ paddingHorizontal: 15, paddingBottom: 20 }}
          renderItem={({ item, index }) => {
            const status = this.getStatus(item);
            return (
              <TouchableOpacity
                onPress={() => this.jumpToPoint(item, index)}
                style={{
                  backgroundColor: "#2e2b28",
                  borderRadius: 10,
                  padding: 15,
                  marginVertical: 6,
                  flexDirection: "row",
                  alignItems: "center",
                  borderWidth: 1,
                  borderColor: "#333",
                }}
              >
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      color: "white",
                      fontSize: 16,
                      fontFamily: "f_nxbold",
                      marginBottom: 4,
                    }}
                  >
                    Click to see address
                  </Text>
                  <Text
                    style={{ color: "#aaa", fontSize: 13, marginBottom: 2 }}
                  >
                    Status: {status}
                  </Text>
                  <Text
                    style={{ color: "#aaa", fontSize: 13, marginBottom: 2 }}
                  >
                    Speed: {item.speed} KM/H
                  </Text>
                  <Text style={{ color: "#aaa", fontSize: 13 }}>
                    Time: {item.fullTime}
                  </Text>
                </View>
                <View
                  style={{
                    backgroundColor: "#f1c40f",
                    borderRadius: 25,
                    width: 45,
                    height: 45,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Icon
                    as={Ionicons}
                    name={index == 0 ? "navigate" : "list"}
                    color="black"
                    size="sm"
                  />
                </View>
              </TouchableOpacity>
            );
          }}
        />
        <TouchableOpacity
          onPress={() => this.setState({ showInfoList: false })}
          style={{
            position: "absolute",
            top: 10,
            right: 15,
          }}
        >
          <Icon
            as={Ionicons}
            name="close-circle"
            size="md"
            style={{ color: "white" }}
          />
        </TouchableOpacity>
      </View>
    );
  }
}
