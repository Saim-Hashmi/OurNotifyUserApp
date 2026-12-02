import React, { Component } from "react";
import {
  TouchableOpacity,
  Dimensions,
  View,
  Image,
  StatusBar,
  Share,
  Animated,
  Linking,
  Platform,
  BackHandler,
  Alert,
  Modal,
  TextInput,
  ScrollView,
  StyleSheet,
} from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { Icon, Button, Box, Text, Center } from "native-base";
import Ionicons from "@expo/vector-icons/Ionicons";
import MapView, { Marker, Polyline } from "react-native-maps";
import Axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import moment from "moment";
import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import Constants from "expo-constants";
import { Dialog, ProgressDialog } from "react-native-simple-dialogs";
import * as Font from "expo-font";
import { DotIndicator } from "react-native-indicators";
import AutoHeightImage from "react-native-auto-height-image";
import Svg, { Circle } from "react-native-svg";
import { SafeAreaView } from "react-native-safe-area-context";
import DateTimePicker from "react-native-modal-datetime-picker";
import api from "../utils/api";
import {
  getFuelSettings,
  saveFuelSettings,
  getFuelRecords,
  addFuelRecord,
  deleteFuelRecord,
  calculateFuelStatus,
} from "../utils/fuelStorage";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const { width } = Dimensions.get("window");

const PRIMARY_GREEN = "#0F5132";
const ACCENT_GREEN = "#15803D";

function SpeedometerGauge({ speed = 0 }) {
  const numericSpeed = Math.max(0, Math.round(parseFloat(speed) || 0));
  const maxSpeed = 160;
  const clamped = Math.min(numericSpeed, maxSpeed);
  const size = 94;
  const strokeWidth = 7;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  // 250-degree arc
  const arcAngle = 250;
  const arcLength = (arcAngle / 360) * circumference;
  const progressLength = (clamped / maxSpeed) * arcLength;

  let arcColor = ACCENT_GREEN;
  if (numericSpeed > 100) {
    arcColor = "#DC2626";
  } else if (numericSpeed > 60) {
    arcColor = "#D97706";
  }

  return (
    <View style={styles.gaugeContainer}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Background Track */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#E5E7EB"
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={`${arcLength} ${circumference}`}
          strokeLinecap="round"
          transform={`rotate(145 ${size / 2} ${size / 2})`}
        />
        {/* Active Progress Arc */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={arcColor}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={`${Math.max(progressLength, 4)} ${circumference}`}
          strokeLinecap="round"
          transform={`rotate(145 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={styles.gaugeCenterText}>
        <Text style={styles.gaugeSpeedValue}>{numericSpeed}</Text>
        <Text style={styles.gaugeSpeedUnit}>KM/H</Text>
      </View>
    </View>
  );
}

export default class Home extends Component {
  constructor() {
    super();
    this.springValue = new Animated.Value(0.3);
    this.scaleValue = new Animated.Value(0.5);
    this.map = null;

    this.state = {
      cardata: null,
      device: {},
      deviceId: null,
      address: null,
      isNormal: true,
      fontLoaded: false,
      sharing_prog: false,
      shareTimeDialog: false,
      shareDialog: false,
      map_polyline: [],
      lang: null,
      region: {
        latitude: 25.375172,
        longitude: 68.348776,
        latitudeDelta: 0.015,
        longitudeDelta: 0.015,
      },
      isDialoge: false,
      isActiveUserDialoge: false,
      isDeviceExpDialog: false,
      noconnection: false,
      usrToken: "",
      userId: "",
      vehicleListVisible: false,
      vehicleList: [],
      vehicleSearch: "",
      refreshingList: false,
      fuelModalVisible: false,
      fuelRecords: [],
      fuelSettings: { avgKmPerLtr: 11.0, pricePerLtr: 330.0 },
      fuelEntryType: "set_current",
      fuelLitersInput: "",
      fuelAvgInput: "11.0",
      fuelPriceInput: "330.0",
      fuelTimestamp: new Date(),
      fuelDatePickerVisible: false,
      parkedSinceTime: null,
      lastIgnitionState: null,
    };
  }

  componentWillUnmount() {
    if (this.state.interval_id) {
      clearInterval(this.state.interval_id);
    }
  }

  isDeviceExpired(ref, deviceId) {
    let url =
      "http://ournotify.com/administration/service.php?tab=is_expired&vehicle_id=" +
      deviceId;
    Axios.get(url)
      .then(function (response) {
        if (response.data.code == "0") {
          ref.setState({ isDeviceExpDialog: true });
        }
      })
      .catch(function (error) {
        console.log("isDeviceExpired Error: ", error);
      });
  }

  AutoLogoutUser(ref, userId) {
    Axios.get(
      "http://ournotify.com/administration/service.php?tab=is_valid&user_id=" +
        userId
    )
      .then(function (response) {
        if (response.data.code == "0") {
          AsyncStorage.setItem("islogin", "0");
          ref.setState({ isActiveUserDialoge: true });
        }
      })
      .catch(function (error) {
        console.log("AutoLogoutUser Error: ", error);
      });
  }

  forceAppUpdate(ref) {
    Axios.get("http://ournotify.com/app_service/version.php")
      .then(function (response) {
        if (response.data.version > "7.0") {
          ref.setState({ isDialoge: true });
        }
      })
      .catch(function (error) {
        console.log("forceAppUpdate Error: ", error);
      });
  }

  componentDidMount() {
    if (Platform.OS != "ios") {
      this.forceAppUpdate(this);
    }
    AsyncStorage.getItem("language").then((val) => {
      if (val != null) {
        var parse = JSON.parse(val);
        this.setState({ lang: parse });
      }
    });

    NetInfo.addEventListener(this.handleFirstConnectivityChange);

    NetInfo.fetch().then((connectionInfo) => {
      this.setState({ noconnection: connectionInfo.type == "none" });
    });

    this.registerForPushNotificationsAsync();

    AsyncStorage.getItem("userdata").then((val) => {
      if (val != null) {
        let json = JSON.parse(val);
        let theuserid = json.id;
        let { id, password, contact } = json;
        this.checkLogin(this, id, contact, password);
        this.AutoLogoutUser(this, theuserid);

        AsyncStorage.getItem("usrToken").then((val3) => {
          if (val3 != null) {
            this.UpdateDeviceId(theuserid, val3);
          }
        });
        this.setState({ userId: theuserid });
        this.fetchAllDevices(theuserid);
      }
    });

    AsyncStorage.getItem("all_device").then((val) => {
      if (val != null) {
        try {
          const parsed = JSON.parse(val);
          if (Array.isArray(parsed)) {
            this.setState({ vehicleList: parsed });
          }
        } catch (e) {}
      }
    });

    Notifications.addNotificationResponseReceivedListener(() => {
      this.props.navigation.navigate("Notifications");
    });

    AsyncStorage.getItem("selected_device").then((val) => {
      if (val != null && val != "") {
        let json = JSON.parse(val);
        this.setState({ deviceId: json.device_id, device: json });
        if (json.device_id != undefined) {
          this.data(this, json.device_id);
        } else {
          this.props.navigation.replace("VehicleSelect");
        }
        this.isDeviceExpired(this, json.id);
        this.startInterval();
        this.loadFuelData(json.device_id);
      } else {
        this.props.navigation.replace("VehicleSelect");
      }
    });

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

  fetchAllDevices = (userId) => {
    if (!userId) return;
    this.setState({ refreshingList: true });
    var myParams = "tab=devices&user_id=" + userId;
    var http = new XMLHttpRequest();
    var url =
      "http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf";
    http.open("POST", url, true);
    http.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    http.onreadystatechange = () => {
      if (http.readyState == 4) {
        this.setState({ refreshingList: false });
        if (http.status == 200) {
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
          try {
            let ojson = JSON.parse(__res);
            if (ojson.status == 0 && Array.isArray(ojson.data)) {
              this.setState({ vehicleList: ojson.data });
              AsyncStorage.setItem("all_device", JSON.stringify(ojson.data));
            }
          } catch (e) {
            console.warn("JSON Parse Error fetching devices in Home.js", e);
          }
        }
      }
    };
    http.send(myParams);
  };

  startInterval() {
    const interval_id = setInterval(() => {
      if (this.state.deviceId) {
        this.data(this, this.state.deviceId);
      }
    }, 1000 * 15);
    this.setState({ interval_id });
  }

  data(ref, deviceId) {
    var myParams = "tab=get_device_current_location&deviceid=" + deviceId;
    var http = new XMLHttpRequest();
    var url =
      "http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf";
    http.open("POST", url, true);
    http.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    http.onreadystatechange = function () {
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
          console.warn("JSON Parse Error in Home.js", e, http.response);
          return;
        }
        if (ojson.code == 0 && ojson.result) {
          const lat = parseFloat(ojson.result.latitude);
          const lng = parseFloat(ojson.result.longitude);
          const n_map_polyline = ref.state.map_polyline.concat([
            { latitude: lat, longitude: lng },
          ]);
          const currentIgnition = !!ojson.result.attributes?.ignition;
          const prevIgnition = ref.state.lastIgnitionState;
          let nextParkedSince = ref.state.parkedSinceTime;

          if (currentIgnition) {
            nextParkedSince = null;
          } else if (prevIgnition === true && !currentIgnition) {
            // Ignition just turned off during live polling
            nextParkedSince = ojson.result.time;
          } else if (!currentIgnition && !nextParkedSince) {
            ref.fetchParkedSince(ref, deviceId);
          }

          ref.setState({
            cardata: ojson.result,
            map_polyline: n_map_polyline,
            lastIgnitionState: currentIgnition,
            parkedSinceTime: nextParkedSince,
          });
          ref.fit(ref, lat, lng);
          ref.getAddress(ref, lat, lng);
        }
      }
    };
    http.send(myParams);
  }

  fit(ref, lat, lng) {
    setTimeout(() => {
      if (ref.map != null) {
        const targetLat =
          lat ?? parseFloat(ref.state.cardata?.latitude || 25.375172);
        const targetLng =
          lng ?? parseFloat(ref.state.cardata?.longitude || 68.348776);
        ref.map.animateToRegion(
          {
            latitude: targetLat,
            longitude: targetLng,
            latitudeDelta: 0.008,
            longitudeDelta: 0.008,
          },
          500
        );
      }
    }, 200);
  }

  handleFirstConnectivityChange = (connectionInfo) => {
    this.setState({ noconnection: connectionInfo.type == "none" });
  };

  UpdateDeviceId(userId, fcmToken) {
    const url =
      "http://ournotify.com/administration/service.php?tab=update_device_id&user_id=" +
      userId +
      "&user_mode=0&device_id=" +
      fcmToken;
    Axios.get(url, {
      headers: { "User-Agent": "Ournotify-App" },
      timeout: 10000,
    }).catch(function (error) {
      console.log("UpdateDeviceId Error: ", error);
    });
  }

  getStatus(data) {
    if (!data) return "Unknown";
    const isMoving = data.ignition && data.motion;
    const isIdle = data.ignition && !data.motion;
    const isParked = !data.ignition && !data.motion;

    if (isMoving) return "Moving";
    if (isIdle) return "Idle";
    if (isParked) return "Parked";
    return "Parked";
  }

  getStatusStyle(status) {
    if (status === "Moving") {
      return { bg: "#DCFCE7", text: "#15803D", dot: "#16A34A" };
    }
    if (status === "Idle") {
      return { bg: "#DBEAFE", text: "#1D4ED8", dot: "#2563EB" };
    }
    return { bg: "#FEF3C7", text: "#B45309", dot: "#D97706" };
  }

  fetchParkedSince(ref, deviceId) {
    if (!deviceId) return;
    const fromDate = moment()
      .subtract(48, "hours")
      .format("YYYY-MM-DD HH:mm:ss");
    const myParams =
      "tab=get_device_positions&deviceid=" +
      deviceId +
      "&from_date=" +
      encodeURIComponent(fromDate);
    const http = new XMLHttpRequest();
    const url =
      "http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf";
    http.open("POST", url, true);
    http.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    http.onreadystatechange = function () {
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
        try {
          const ojson = JSON.parse(__res);
          const positions = ojson?.result;
          if (Array.isArray(positions) && positions.length > 0) {
            let offSince = positions[positions.length - 1].time;
            for (let i = positions.length - 1; i >= 0; i--) {
              const ign = !!positions[i]?.attributes?.ignition;
              if (ign) {
                break;
              }
              offSince = positions[i].time;
            }
            ref.setState({ parkedSinceTime: offSince });
          }
        } catch (e) {
          console.warn("fetchParkedSince parse error:", e);
        }
      }
    };
    http.send(myParams);
  }

  getDurationText(timeStr, parkedSinceTime, statusLabel) {
    const referenceStr =
      statusLabel === "Parked" && parkedSinceTime ? parkedSinceTime : timeStr;
    if (!referenceStr) return "0hr 0mins";
    const updated = moment(referenceStr, "YYYY-MM-DD HH:mm:ss");
    if (!updated.isValid()) return "0hr 0mins";
    const diffMins = Math.max(0, moment().diff(updated, "minutes"));
    const hrs = Math.floor(diffMins / 60);
    const mins = diffMins % 60;
    return `${hrs}hr ${mins}mins`;
  }

  getMileageText(attributes) {
    if (!attributes) return "0.0 KM";
    const meters =
      attributes.totalDistance ?? attributes.distance ?? attributes.odometer ?? 0;
    const km = parseFloat(meters) / 1000;
    if (isNaN(km)) return "0.0 KM";
    return `${km.toFixed(1)} KM`;
  }

  getCurrentOdometerKm(attributes) {
    if (!attributes) return 0;
    const meters =
      attributes.totalDistance ?? attributes.distance ?? attributes.odometer ?? 0;
    const km = parseFloat(meters) / 1000;
    return isNaN(km) ? 0 : km;
  }

  loadFuelData = async (deviceId) => {
    if (!deviceId) return;
    const [records, settings] = await Promise.all([
      getFuelRecords(deviceId),
      getFuelSettings(deviceId),
    ]);
    this.setState({
      fuelRecords: records,
      fuelSettings: settings,
      fuelAvgInput: String(settings.avgKmPerLtr),
      fuelPriceInput: String(settings.pricePerLtr),
    });
  };

  handleSaveFuelRecord = async () => {
    const liters = parseFloat(this.state.fuelLitersInput);
    if (isNaN(liters) || liters <= 0) {
      Alert.alert("Invalid Input", "Please enter fuel amount in liters.");
      return;
    }
    const avg = parseFloat(this.state.fuelAvgInput) || 11.0;
    const price = parseFloat(this.state.fuelPriceInput) || 330.0;
    const odometerKm = this.getCurrentOdometerKm(this.state.cardata?.attributes);

    const savedSettings = await saveFuelSettings(this.state.deviceId, {
      avgKmPerLtr: avg,
      pricePerLtr: price,
    });
    const updatedRecords = await addFuelRecord(this.state.deviceId, {
      type: this.state.fuelEntryType,
      liters,
      avgKmPerLtr: avg,
      pricePerLtr: price,
      odometerKm,
      timestamp: this.state.fuelTimestamp.toISOString(),
    });

    this.setState({
      fuelRecords: updatedRecords,
      fuelSettings: savedSettings || { avgKmPerLtr: avg, pricePerLtr: price },
      fuelLitersInput: "",
      fuelTimestamp: new Date(),
    });
  };

  handleDeleteFuelRecord = async (recordId) => {
    const updatedRecords = await deleteFuelRecord(this.state.deviceId, recordId);
    this.setState({ fuelRecords: updatedRecords });
  };

  selectVehicleFromDrawer = (item) => {
    AsyncStorage.setItem("selected_device", JSON.stringify(item));
    this.setState({
      device: item,
      deviceId: item.device_id,
      vehicleListVisible: false,
      map_polyline: [],
      address: null,
      parkedSinceTime: null,
      lastIgnitionState: null,
    });
    this.data(this, item.device_id);
    this.isDeviceExpired(this, item.id);
    this.loadFuelData(item.device_id);
  };

  render() {
    let Value = this.state.lang;
    if (this.state.cardata == null || !this.state.fontLoaded) {
      return (
        <Box flex={1}>
          <Image
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: 0,
              right: 0,
            }}
            source={require("../imgs/blue_grad.png")}
          />
          <Center mt={100}>
            <AutoHeightImage
              width={width - 150}
              style={{ resizeMode: "contain" }}
              source={require("../imgs/full_app_icon.png")}
            />
          </Center>
          <Center mt={10}>
            <DotIndicator color="#fff" />
          </Center>
        </Box>
      );
    }

    const { cardata, device, address } = this.state;
    const attrs = cardata.attributes || {};
    const statusLabel = this.getStatus(attrs);
    const statusColors = this.getStatusStyle(statusLabel);
    const durationText = this.getDurationText(
      cardata.time,
      this.state.parkedSinceTime,
      statusLabel
    );
    const ignitionOn = !!attrs.ignition;
    const engineBlocked = !!attrs.blocked;
    const mileageText = this.getMileageText(attrs);
    const currentOdometerKm = this.getCurrentOdometerKm(attrs);
    const fuelStatus = calculateFuelStatus(
      this.state.fuelRecords,
      currentOdometerKm,
      this.state.fuelSettings.avgKmPerLtr
    );
    const updatedFormatted = moment(
      cardata.time,
      "YYYY-MM-DD HH:mm:ss"
    ).isValid()
      ? moment(cardata.time, "YYYY-MM-DD HH:mm:ss").format("YYYY-MMM-DD hh:mm A")
      : cardata.time || "--";

    const filteredVehicles = this.state.vehicleList.filter((v) => {
      if (!this.state.vehicleSearch.trim()) return true;
      return (v.name || "")
        .toLowerCase()
        .includes(this.state.vehicleSearch.trim().toLowerCase());
    });

    return (
      <SafeAreaView style={styles.root} edges={["top", "bottom"]}>
        <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />

        {/* Dialogs */}
        <ProgressDialog
          visible={this.state.sharing_prog}
          title="Sharing..."
          message="Please, wait..."
        />

        {/* Auto Logout User */}
        <Dialog
          dialogStyle={{ borderRadius: 15 }}
          visible={this.state.isActiveUserDialoge}
        >
          <View>
            <View style={styles.dialogHeader}>
              <Text style={styles.dialogTitle}>
                {api.print("PleaseLogin", Value)}
              </Text>
            </View>
            <View style={styles.dialogDivider} />
            <Text style={{ fontFamily: "f_nxlight", fontSize: 18 }}>
              {" "}
              {api.print("needtologin", Value)}
            </Text>
            <TouchableOpacity
              style={{ marginTop: 20, alignSelf: "center" }}
              onPress={() => this.props.navigation.replace("Login")}
            >
              <Text style={{ textAlign: "center", fontFamily: "f_nxlight" }}>
                {" "}
                {api.print("Okay", Value)}
              </Text>
            </TouchableOpacity>
          </View>
        </Dialog>

        {/* Force Update App Dialog */}
        <Dialog
          dialogStyle={{ borderRadius: 15 }}
          visible={this.state.isDialoge}
        >
          <View>
            <View style={styles.dialogHeader}>
              <Text style={styles.dialogTitle}>
                {" "}
                {api.print("Update", Value)}
              </Text>
            </View>
            <View style={styles.dialogDivider} />
            <Text style={{ fontFamily: "f_nxlight", fontSize: 18 }}>
              {api.print("Ournotifynewupdate", Value)}
            </Text>
            <View style={styles.dialogActions}>
              <TouchableOpacity
                style={{ marginTop: 20, width: "50%" }}
                onPress={() => BackHandler.exitApp()}
              >
                <Text style={{ textAlign: "center", fontFamily: "f_nxlight" }}>
                  {api.print("Close", Value)}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{ marginTop: 20, width: "50%" }}
                onPress={() => {
                  const PLAY_STORE_LINK =
                    "market://details?id=com.ournotify.app";
                  if (Platform.OS !== "ios") {
                    Linking.openURL(PLAY_STORE_LINK).catch((err) =>
                      console.error("An error occurred", err)
                    );
                  }
                }}
              >
                <Text style={{ textAlign: "center", fontFamily: "f_nxlight" }}>
                  {api.print("GoToPlayStore", Value)}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Dialog>

        {/* No Internet Dialog */}
        <Dialog visible={this.state.noconnection}>
          <View>
            <View
              style={{
                justifyContent: "center",
                alignItems: "center",
                padding: 30,
              }}
            >
              <Image
                source={require("../imgs/no_connection.png")}
                style={{
                  tintColor: "#ccc",
                  width: 100,
                  height: 100,
                  resizeMode: "contain",
                }}
              />
              <Text
                style={{
                  color: "#ccc",
                  fontFamily: "f_nxbold",
                  fontSize: 18,
                  marginTop: 10,
                }}
              >
                {api.print("NoInternetConnection", Value)}
              </Text>
              <View
                style={{
                  backgroundColor: "#ccc",
                  height: 1,
                  width: "100%",
                  marginTop: 20,
                }}
              />
            </View>
            <Button
              block
              style={{
                alignSelf: "center",
                backgroundColor: "#ccc",
                width: "80%",
                height: 35,
                borderRadius: 5,
                marginTop: -5,
              }}
              onPress={() => {
                this.setState({ noconnection: false });
                this.props.navigation.replace("Safemode");
              }}
            >
              <Text style={{ color: "#000", alignSelf: "center" }}>
                {api.print("EnterSafemode", Value)}{" "}
              </Text>
            </Button>
          </View>
        </Dialog>

        {/* Share Time Dialog */}
        <Dialog
          visible={this.state.shareTimeDialog}
          onTouchOutside={() => this.setState({ shareTimeDialog: false })}
        >
          <View>
            <Text style={styles.shareTitle}>
              {api.print("SELECTTIMEFORLOCATIONSHARE", Value)}
            </Text>
            <Button
              bg="#ffc239"
              rounded="md"
              onPress={() => {
                this.getShareLink(this, device, "1", "15 MINUTES");
                this.setState({ shareTimeDialog: false });
              }}
              mt={2}
            >
              <Text style={{ color: "#000" }}>
                {api.print("MINUTESfif", Value)}
              </Text>
            </Button>
            <Button
              bg="#ffc239"
              rounded="md"
              onPress={() => {
                this.getShareLink(this, device, "2", "30 MINUTES");
                this.setState({ shareTimeDialog: false });
              }}
              mt={2}
            >
              <Text style={{ color: "#000" }}>
                {api.print("MINUTESthi", Value)}
              </Text>
            </Button>
            <Button
              bg="#ffc239"
              rounded="md"
              onPress={() => {
                this.getShareLink(this, device, "3", "1 Hour");
                this.setState({ shareTimeDialog: false });
              }}
              mt={2}
            >
              <Text style={{ color: "#000" }}>{api.print("Hour", Value)}</Text>
            </Button>
          </View>
        </Dialog>

        {/* Share Dialog */}
        <Dialog
          visible={this.state.shareDialog}
          onTouchOutside={() => this.setState({ shareDialog: false })}
        >
          <View>
            <Text style={styles.shareTitle}>
              {api.print("SHAREYOURVEHICLELOCATION", Value)}
            </Text>
            <Button
              bg="#ffc239"
              rounded="md"
              onPress={() => {
                const link =
                  "Click here to see current location of *" +
                  device.name +
                  "*\n";
                Share.share(
                  {
                    message:
                      link +
                      "http://maps.google.com/maps?daddr=" +
                      cardata.latitude +
                      "," +
                      cardata.longitude +
                      " (Device Location)",
                    title: "Device CurrentLocation",
                  },
                  { dialogTitle: "Device CurrentLocation" }
                );
                this.setState({ shareDialog: false });
              }}
              mt={4}
            >
              <Text style={{ color: "#000" }}>
                {api.print("SHARECURRENTLOCATION", Value)}
              </Text>
            </Button>
            <Button
              bg="#ffc239"
              rounded="md"
              onPress={() => {
                this.setState({ shareDialog: false, shareTimeDialog: true });
              }}
              mt={2}
            >
              <Text style={{ color: "#000" }}>
                {api.print("SHARELIVELOCATION", Value)}
              </Text>
            </Button>
          </View>
        </Dialog>

        {/* Top Header Bar */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.menuBtn}
            onPress={() => this.props.navigation.openDrawer()}
            activeOpacity={0.7}
          >
            <Ionicons name="menu-outline" size={24} color="#111827" />
            <Text style={styles.menuText}>Menu</Text>
          </TouchableOpacity>

          <Image
            source={require("../imgs/ournotify_ovl.png")}
            style={styles.headerLogo}
          />

          <View style={styles.headerRight}>
            <TouchableOpacity
              style={styles.headerAction}
              onPress={() => this.props.navigation.navigate("Notifications")}
              activeOpacity={0.7}
            >
              <View>
                <Ionicons
                  name="notifications-outline"
                  size={20}
                  color="#111827"
                />
                <View style={styles.alertDot} />
              </View>
              <Text style={styles.headerActionLabel}>Alerts</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.headerAction}
              onPress={() => this.setState({ vehicleListVisible: true })}
              activeOpacity={0.7}
            >
              <Ionicons name="list-outline" size={21} color="#111827" />
              <Text style={styles.headerActionLabel}>List</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Map Area */}
        <View style={styles.mapContainer}>
          <MapView
            ref={(map) => {
              this.map = map;
            }}
            scrollEnabled={true}
            style={StyleSheet.absoluteFillObject}
            provider={this.props.provider}
            maxZoomLevel={this.state.isNormal ? 17 : 20}
            mapType={this.state.isNormal ? "standard" : "hybrid"}
            initialRegion={{
              latitude: parseFloat(cardata.latitude) || 25.375172,
              longitude: parseFloat(cardata.longitude) || 68.348776,
              latitudeDelta: 0.015,
              longitudeDelta: 0.015,
            }}
          >
            <Polyline
              coordinates={this.state.map_polyline}
              strokeColor={PRIMARY_GREEN}
              strokeWidth={4}
            />
            <Marker
              coordinate={{
                latitude: parseFloat(cardata.latitude),
                longitude: parseFloat(cardata.longitude),
              }}
              rotation={parseFloat(cardata.course || 0)}
              anchor={{ x: 0.5, y: 0.5 }}
            >
              <Image
                style={{ width: 38, height: 38, resizeMode: "contain" }}
                source={require("../imgs/marker_icon.png")}
              />
            </Marker>
          </MapView>

          {/* Top-Left Map Controls */}
          <View style={styles.mapTopLeftControls}>
            <TouchableOpacity
              style={[
                styles.mapFloatingBtn,
                !this.state.isNormal && styles.mapFloatingBtnActive,
              ]}
              onPress={() => this.setState({ isNormal: !this.state.isNormal })}
              activeOpacity={0.8}
            >
              <Ionicons
                name="layers-outline"
                size={20}
                color={!this.state.isNormal ? "#FFFFFF" : "#1F2937"}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.mapFloatingBtn}
              onPress={() => this.setState({ shareDialog: true })}
              activeOpacity={0.8}
            >
              <Ionicons name="share-social-outline" size={20} color="#1F2937" />
            </TouchableOpacity>
          </View>

          {/* Bottom-Right Locate Control */}
          <TouchableOpacity
            style={styles.mapLocateBtn}
            onPress={() => this.fit(this)}
            activeOpacity={0.8}
          >
            <Ionicons name="locate-outline" size={22} color="#1F2937" />
          </TouchableOpacity>
        </View>

        {/* Bottom Vehicle Info Card */}
        <View style={styles.infoCard}>
          {/* Top Row: REG NO + Status Pill */}
          <View style={styles.infoTopRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.regNoLabel}>REG NO</Text>
              <Text style={styles.regNoValue} numberOfLines={1}>
                {device.name || cardata.name || "Vehicle"}
              </Text>
            </View>
            <View
              style={[
                styles.statusPill,
                { backgroundColor: statusColors.bg },
              ]}
            >
              <Text style={[styles.statusPillText, { color: statusColors.text }]}>
                {statusLabel} • {durationText}
              </Text>
            </View>
          </View>

          {/* Address Row */}
          <View style={styles.addressRow}>
            <Ionicons name="location" size={14} color={ACCENT_GREEN} />
            <Text style={styles.addressText} numberOfLines={1}>
              {address == null ? "Fetching address..." : address}
            </Text>
          </View>

          {/* Info Grid + Speedometer */}
          <View style={styles.statsMainRow}>
            <View style={styles.statsGrid}>
              {/* Row 1 */}
              <View style={styles.statsRow}>
                <View style={styles.statCell}>
                  <Ionicons
                    name="key-outline"
                    size={16}
                    color="#0284C7"
                    style={styles.statIcon}
                  />
                  <View>
                    <Text style={styles.statLabel}>Ignition</Text>
                    <Text
                      style={[
                        styles.statValue,
                        { color: ignitionOn ? ACCENT_GREEN : "#DC2626" },
                      ]}
                    >
                      {ignitionOn ? "On" : "Off"}
                    </Text>
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.statCell}
                  activeOpacity={0.7}
                  onPress={() => {
                    if (device.engine == "1") {
                      this.props.navigation.navigate("EngineOnOff");
                    }
                  }}
                >
                  <Ionicons
                    name="cog-outline"
                    size={16}
                    color="#1F2937"
                    style={styles.statIcon}
                  />
                  <View>
                    <Text style={styles.statLabel}>Engine</Text>
                    <Text
                      style={[
                        styles.statValue,
                        { color: engineBlocked ? "#DC2626" : "#111827" },
                      ]}
                    >
                      {engineBlocked ? "Killed" : "Release"}
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>

              {/* Row 2 */}
              <View style={styles.statsRow}>
                <TouchableOpacity
                  style={styles.statCell}
                  activeOpacity={0.7}
                  onPress={() => this.props.navigation.navigate("ShowGeofencing")}
                >
                  <Ionicons
                    name="radio-button-on-outline"
                    size={16}
                    color="#0284C7"
                    style={styles.statIcon}
                  />
                  <View>
                    <Text style={styles.statLabel}>Geo Fence</Text>
                    <Text style={styles.statValue}>Active</Text>
                  </View>
                </TouchableOpacity>

                <View style={styles.statCell}>
                  <Ionicons
                    name="car-sport-outline"
                    size={16}
                    color="#374151"
                    style={styles.statIcon}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.statLabel}>Vehicle</Text>
                    <Text style={styles.statValue} numberOfLines={1}>
                      {device.model_name || "Car"}
                    </Text>
                  </View>
                </View>
              </View>

              {/* Row 3 */}
              <View style={[styles.statsRow, { marginBottom: 0 }]}>
                <View style={styles.statCell}>
                  <Ionicons
                    name="speedometer-outline"
                    size={16}
                    color="#D97706"
                    style={styles.statIcon}
                  />
                  <View>
                    <Text style={styles.statLabel}>Mileage</Text>
                    <Text style={styles.statValue}>{mileageText}</Text>
                  </View>
                </View>

                <View style={styles.statCell}>
                  <Ionicons
                    name="calendar-outline"
                    size={16}
                    color="#374151"
                    style={styles.statIcon}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.statLabel}>Updated</Text>
                    <Text style={styles.statValueSmall} numberOfLines={1}>
                      {updatedFormatted}
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.gaugeColumn}>
              <SpeedometerGauge speed={cardata.speed} />
              <TouchableOpacity
                style={styles.fuelPillBtn}
                onPress={() => this.setState({ fuelModalVisible: true })}
                activeOpacity={0.75}
              >
                <Ionicons name="water-outline" size={12} color={PRIMARY_GREEN} />
                <Text style={styles.fuelPillText}>
                  {fuelStatus.hasData
                    ? `${fuelStatus.remainingLiters.toFixed(1)} L`
                    : "Set Fuel"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Bottom Navigation Bar */}
        <View style={styles.bottomNav}>
          <TouchableOpacity
            style={styles.navItem}
            onPress={() => this.fit(this)}
            activeOpacity={0.7}
          >
            <Ionicons name="grid" size={20} color={PRIMARY_GREEN} />
            <Text style={[styles.navLabel, styles.navLabelActive]}>
              Dashboard
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => this.props.navigation.navigate("ShowAllDevices")}
            activeOpacity={0.7}
          >
            <Ionicons name="car-outline" size={22} color="#6B7280" />
            <Text style={styles.navLabel}>Vehicles</Text>
          </TouchableOpacity>

          <View style={styles.navCenterWrapper}>
            <TouchableOpacity
              style={styles.navCenterBtn}
              activeOpacity={0.85}
              onPress={() => {
                Linking.openURL(
                  "http://maps.google.com/maps?daddr=" +
                    cardata.latitude +
                    "," +
                    cardata.longitude +
                    " (" +
                    (device.name || "Vehicle") +
                    " Location)"
                );
              }}
            >
              <Ionicons name="navigate" size={22} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => this.setState({ vehicleListVisible: true })}
            activeOpacity={0.7}
          >
            <Ionicons name="list-outline" size={22} color="#6B7280" />
            <Text style={styles.navLabel}>List</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => this.props.navigation.navigate("AccountScreen")}
            activeOpacity={0.7}
          >
            <Ionicons name="person-outline" size={20} color="#6B7280" />
            <Text style={styles.navLabel}>Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Right-Side Vehicle List Drawer Modal */}
        <Modal
          visible={this.state.vehicleListVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => this.setState({ vehicleListVisible: false })}
        >
          <View style={styles.drawerOverlay}>
            <TouchableOpacity
              style={styles.drawerBackdrop}
              activeOpacity={1}
              onPress={() => this.setState({ vehicleListVisible: false })}
            />
            <SafeAreaView style={styles.rightDrawer} edges={["top", "bottom"]}>
              <View style={styles.drawerSearchRow}>
                <TextInput
                  style={styles.drawerSearchInput}
                  placeholder="Enter Reg No"
                  placeholderTextColor="#9CA3AF"
                  value={this.state.vehicleSearch}
                  onChangeText={(text) => this.setState({ vehicleSearch: text })}
                />
                <TouchableOpacity
                  onPress={() => this.fetchAllDevices(this.state.userId)}
                  style={styles.drawerRefreshBtn}
                >
                  <Ionicons name="refresh" size={20} color="#111827" />
                </TouchableOpacity>
              </View>

              <View style={styles.drawerGroupHeader}>
                <Text style={styles.drawerGroupTitle}>ALL VEHICLES</Text>
              </View>

              <ScrollView style={styles.drawerScroll}>
                {filteredVehicles.map((item, idx) => {
                  const isSelected = item.device_id === this.state.deviceId;
                  return (
                    <TouchableOpacity
                      key={item.id || idx}
                      style={[
                        styles.drawerVehicleRow,
                        isSelected && styles.drawerVehicleRowSelected,
                      ]}
                      onPress={() => this.selectVehicleFromDrawer(item)}
                      activeOpacity={0.75}
                    >
                      <View style={styles.drawerVehicleLeft}>
                        <Ionicons
                          name="car-sport"
                          size={20}
                          color={isSelected ? PRIMARY_GREEN : "#6B7280"}
                          style={{ marginRight: 10 }}
                        />
                        <Text style={styles.drawerVehicleName}>
                          {item.name}
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.drawerStatusBadge,
                          {
                            backgroundColor: isSelected
                              ? "#DBEAFE"
                              : "#FEF3C7",
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.drawerStatusText,
                            {
                              color: isSelected ? "#1D4ED8" : "#B45309",
                            },
                          ]}
                        >
                          {isSelected ? "Active" : "Select"}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  );
                })}
                {filteredVehicles.length === 0 && (
                  <Text style={styles.drawerEmptyText}>
                    No vehicles found.
                  </Text>
                )}
              </ScrollView>
            </SafeAreaView>
          </View>
        </Modal>

        {/* Fuel & Mileage Modal */}
        <Modal
          visible={this.state.fuelModalVisible}
          transparent={true}
          animationType="slide"
          onRequestClose={() => this.setState({ fuelModalVisible: false })}
        >
          <View style={styles.fuelModalOverlay}>
            <View style={styles.fuelModalCard}>
              <View style={styles.fuelModalHeader}>
                <View>
                  <Text style={styles.fuelModalTitle}>Fuel & Mileage Tracker</Text>
                  <Text style={styles.fuelModalSubtitle}>
                    {device.name || "Vehicle"} • Stored locally
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() => this.setState({ fuelModalVisible: false })}
                  style={styles.fuelCloseBtn}
                >
                  <Ionicons name="close" size={22} color="#374151" />
                </TouchableOpacity>
              </View>

              <ScrollView showsVerticalScrollIndicator={false}>
                {/* Current Fuel Summary */}
                <View style={styles.fuelSummaryRow}>
                  <View style={styles.fuelSummaryBox}>
                    <Text style={styles.fuelSummaryLabel}>Remaining</Text>
                    <Text style={styles.fuelSummaryVal}>
                      {fuelStatus.hasData
                        ? `${fuelStatus.remainingLiters.toFixed(1)} L`
                        : "--"}
                    </Text>
                  </View>
                  <View style={styles.fuelSummaryBox}>
                    <Text style={styles.fuelSummaryLabel}>Est. Range</Text>
                    <Text style={styles.fuelSummaryVal}>
                      {fuelStatus.hasData
                        ? `${Math.round(fuelStatus.estimatedRangeKm)} KM`
                        : "--"}
                    </Text>
                  </View>
                  <View style={styles.fuelSummaryBox}>
                    <Text style={styles.fuelSummaryLabel}>Driven</Text>
                    <Text style={styles.fuelSummaryVal}>
                      {fuelStatus.hasData
                        ? `${fuelStatus.kmSinceBase.toFixed(1)} KM`
                        : "--"}
                    </Text>
                  </View>
                </View>

                {/* Entry Mode Toggle */}
                <View style={styles.fuelModeRow}>
                  <TouchableOpacity
                    style={[
                      styles.fuelModeBtn,
                      this.state.fuelEntryType === "set_current" &&
                        styles.fuelModeBtnActive,
                    ]}
                    onPress={() =>
                      this.setState({ fuelEntryType: "set_current" })
                    }
                  >
                    <Text
                      style={[
                        styles.fuelModeText,
                        this.state.fuelEntryType === "set_current" &&
                          styles.fuelModeTextActive,
                      ]}
                    >
                      Set Current Fuel
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.fuelModeBtn,
                      this.state.fuelEntryType === "refuel" &&
                        styles.fuelModeBtnActive,
                    ]}
                    onPress={() => this.setState({ fuelEntryType: "refuel" })}
                  >
                    <Text
                      style={[
                        styles.fuelModeText,
                        this.state.fuelEntryType === "refuel" &&
                          styles.fuelModeTextActive,
                      ]}
                    >
                      + Add Refuel
                    </Text>
                  </TouchableOpacity>
                </View>

                {/* Form Inputs */}
                <View style={styles.fuelInputRow}>
                  <View style={{ flex: 1, marginRight: 8 }}>
                    <Text style={styles.fuelInputLabel}>Fuel (Liters)</Text>
                    <TextInput
                      style={styles.fuelInput}
                      keyboardType="decimal-pad"
                      placeholder="e.g. 20"
                      placeholderTextColor="#9CA3AF"
                      value={this.state.fuelLitersInput}
                      onChangeText={(val) =>
                        this.setState({ fuelLitersInput: val })
                      }
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.fuelInputLabel}>Avg (KM/L)</Text>
                    <TextInput
                      style={styles.fuelInput}
                      keyboardType="decimal-pad"
                      placeholder="11.0"
                      placeholderTextColor="#9CA3AF"
                      value={this.state.fuelAvgInput}
                      onChangeText={(val) =>
                        this.setState({ fuelAvgInput: val })
                      }
                    />
                  </View>
                </View>

                <View style={styles.fuelInputRow}>
                  <View style={{ flex: 1, marginRight: 8 }}>
                    <Text style={styles.fuelInputLabel}>Loaded Date & Time</Text>
                    <TouchableOpacity
                      style={styles.fuelDateBtn}
                      onPress={() =>
                        this.setState({ fuelDatePickerVisible: true })
                      }
                    >
                      <Ionicons
                        name="calendar-outline"
                        size={15}
                        color="#374151"
                      />
                      <Text style={styles.fuelDateText} numberOfLines={1}>
                        {moment(this.state.fuelTimestamp).format(
                          "DD MMM, hh:mm A"
                        )}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.fuelInputLabel}>Price / Ltr</Text>
                    <TextInput
                      style={styles.fuelInput}
                      keyboardType="decimal-pad"
                      placeholder="330"
                      placeholderTextColor="#9CA3AF"
                      value={this.state.fuelPriceInput}
                      onChangeText={(val) =>
                        this.setState({ fuelPriceInput: val })
                      }
                    />
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.fuelSaveBtn}
                  onPress={this.handleSaveFuelRecord}
                  activeOpacity={0.8}
                >
                  <Text style={styles.fuelSaveBtnText}>Save Fuel Record</Text>
                </TouchableOpacity>

                {/* History List */}
                <Text style={styles.fuelHistoryTitle}>
                  Previous Records ({this.state.fuelRecords.length})
                </Text>
                {this.state.fuelRecords.length === 0 ? (
                  <Text style={styles.fuelEmptyHistory}>
                    No fuel records saved yet. Add your current fuel level above
                    to start tracking.
                  </Text>
                ) : (
                  this.state.fuelRecords.map((rec) => (
                    <View key={rec.id} style={styles.fuelHistoryRow}>
                      <View style={{ flex: 1 }}>
                        <View
                          style={{
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 6,
                          }}
                        >
                          <View
                            style={[
                              styles.fuelHistoryBadge,
                              {
                                backgroundColor:
                                  rec.type === "set_current"
                                    ? "#DBEAFE"
                                    : "#DCFCE7",
                              },
                            ]}
                          >
                            <Text
                              style={[
                                styles.fuelHistoryBadgeText,
                                {
                                  color:
                                    rec.type === "set_current"
                                      ? "#1D4ED8"
                                      : "#15803D",
                                },
                              ]}
                            >
                              {rec.type === "set_current"
                                ? "Tank Set"
                                : "Refuel"}
                            </Text>
                          </View>
                          <Text style={styles.fuelHistoryLiters}>
                            {rec.type === "refuel" ? "+" : ""}
                            {parseFloat(rec.liters).toFixed(1)} L
                          </Text>
                        </View>
                        <Text style={styles.fuelHistoryMeta}>
                          {moment(rec.timestamp).format("YYYY-MMM-DD hh:mm A")} •{" "}
                          {parseFloat(rec.odometerKm || 0).toFixed(1)} KM
                        </Text>
                      </View>
                      <TouchableOpacity
                        onPress={() => this.handleDeleteFuelRecord(rec.id)}
                        style={{ padding: 6 }}
                      >
                        <Ionicons
                          name="trash-outline"
                          size={18}
                          color="#DC2626"
                        />
                      </TouchableOpacity>
                    </View>
                  ))
                )}
              </ScrollView>
            </View>
          </View>
        </Modal>

        <DateTimePicker
          isVisible={this.state.fuelDatePickerVisible}
          mode="datetime"
          date={this.state.fuelTimestamp}
          maximumDate={new Date()}
          onConfirm={(date) =>
            this.setState({
              fuelTimestamp: date,
              fuelDatePickerVisible: false,
            })
          }
          onCancel={() => this.setState({ fuelDatePickerVisible: false })}
        />

        {/* Device Expired Overlay */}
        {this.state.isDeviceExpDialog && (
          <View style={styles.expiredOverlay}>
            <View style={{ paddingHorizontal: 24 }}>
              <View style={styles.dialogHeader}>
                <Text style={styles.dialogTitle}>Device Expired</Text>
              </View>
              <View style={styles.dialogDivider} />
              <Text
                style={{
                  fontFamily: "f_nxlight",
                  fontSize: 18,
                  textAlign: "center",
                }}
              >
                Your selected device has been expired please select an other
                device
              </Text>
              <View style={styles.dialogActions}>
                <TouchableOpacity
                  style={[styles.expiredBtn, { backgroundColor: "#e74c3c" }]}
                  onPress={() => {
                    this.props.navigation.replace("Login");
                    AsyncStorage.setItem("islogin", "0");
                    AsyncStorage.setItem("selected_device", "0");
                  }}
                >
                  <Text style={styles.expiredBtnText}>Logout</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.expiredBtn,
                    { backgroundColor: "#1D6A89", marginLeft: 20 },
                  ]}
                  onPress={() => {
                    AsyncStorage.setItem("selected_device", "");
                    this.props.navigation.replace("VehicleSelect");
                  }}
                >
                  <Text style={styles.expiredBtnText}>Okay</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      </SafeAreaView>
    );
  }

  getAddress(ref, lat, lng) {
    const url =
      "https://maps.googleapis.com/maps/api/geocode/json?latlng=" +
      lat +
      "," +
      lng +
      "&key=AIzaSyApKsWmzTd9S-oZEhMTQ_k5s7TsUNxCVWo";

    Axios.get(url, { timeout: 10000 })
      .then((response) => {
        if (response.data.results && response.data.results.length > 0) {
          const address = response.data.results[0].formatted_address;
          ref.setState({ address });
        } else {
          ref.setState({ address: "No Address Found" });
        }
      })
      .catch(function (error) {
        console.log("getAddress Error: ", error);
      });
  }

  getShareLink(ref, device, timing_index, time_title) {
    this.setState({ sharing_prog: true });
    const url =
      "http://ournotify.com/administration/service.php?tab=share_live&vehicle_id=" +
      device.id +
      "&timing_index=" +
      timing_index;
    let link =
      "Click here to see Live location of *" +
      device.name +
      "* for " +
      time_title +
      "\n";
    Axios.get(url)
      .then(function (response) {
        ref.setState({ sharing_prog: false });
        if (response.data.status == "1") {
          link += response.data.code;
          Share.share(
            { message: link, title: "Device Location" },
            {
              dialogTitle: "Device Location",
              excludedActivityTypes: ["com.apple.UIKit.activity.PostToTwitter"],
            }
          );
        } else {
          alert("Something went wrong");
        }
      })
      .catch(function (error) {
        ref.setState({ sharing_prog: false });
        console.log("getShareLink Error: ", error);
      });
  }

  async registerForPushNotificationsAsync() {
    let token;
    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync("general_noti", {
        name: "notice",
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: "#FF231F7C",
      });
    }
    if (Device.isDevice) {
      const { status: existingStatus } =
        await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      if (finalStatus !== "granted") {
        return;
      }

      try {
        const projectId =
          Constants?.expoConfig?.extra?.eas?.projectId ??
          Constants?.easConfig?.projectId;
        token = (
          await Notifications.getExpoPushTokenAsync({ projectId })
        ).data;
        AsyncStorage.setItem("usrToken", token);

        AsyncStorage.getItem("userdata").then((val) => {
          if (val != null) {
            let json = JSON.parse(val);
            this.UpdateDeviceId(json.id, token);
          }
        });
      } catch (e) {
        console.warn("Error getting push token:", e);
      }
    }
  }

  checkLogin = (ref, id, username, password) => {
    var myParams = "tab=login&username=" + username + "&password=" + password;
    var http = new XMLHttpRequest();
    var url =
      "http://ournotify.com/administration/service.php?user_key=ournotify&user_password=umMu6BEAw3Yf";
    http.open("POST", url, true);
    http.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    http.onreadystatechange = function () {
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
          return;
        }
        if (ojson.status != 0) {
          AsyncStorage.getItem("usrToken").then((val) => {
            ref.LogoutOutUser(ref, id, val || "");
          });
        }
      }
    };
    http.send(myParams);
  };

  LogoutOutUser = (ref, userId, fcmToken) => {
    const url =
      "http://ournotify.com/administration/service.php?tab=logout_user&user_id=" +
      userId +
      "&device_id=" +
      fcmToken;
    Axios.get(url, {
      headers: { "User-Agent": "Ournotify-App" },
      timeout: 10000,
    })
      .then(function () {
        AsyncStorage.setItem("islogin", "0");
        AsyncStorage.setItem("selected_device", "0");
        ref.props.navigation.replace("Login");
      })
      .catch(function (error) {
        console.log("LogoutOutUser Error: ", error);
      });
  };
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    height: 56,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  menuBtn: {
    flexDirection: "row",
    alignItems: "center",
  },
  menuText: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  headerLogo: {
    height: 30,
    width: 128,
    resizeMode: "contain",
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  headerAction: {
    alignItems: "center",
    justifyContent: "center",
  },
  headerActionLabel: {
    fontSize: 10,
    color: "#374151",
    marginTop: 1,
    fontWeight: "500",
  },
  alertDot: {
    position: "absolute",
    top: -1,
    right: -1,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#DC2626",
  },
  mapContainer: {
    flex: 1,
    position: "relative",
  },
  mapTopLeftControls: {
    position: "absolute",
    top: 14,
    left: 12,
    gap: 10,
  },
  mapFloatingBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  mapFloatingBtnActive: {
    backgroundColor: PRIMARY_GREEN,
  },
  mapLocateBtn: {
    position: "absolute",
    bottom: 24,
    right: 14,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -14,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 8,
  },
  infoTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  regNoLabel: {
    fontSize: 10,
    color: "#6B7280",
    fontWeight: "600",
    letterSpacing: 0.4,
  },
  regNoValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    marginTop: 1,
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  statusPillText: {
    fontSize: 11,
    fontWeight: "700",
  },
  addressRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    marginBottom: 10,
  },
  addressText: {
    marginLeft: 5,
    fontSize: 12,
    color: "#4B5563",
    flex: 1,
  },
  statsMainRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  statsGrid: {
    flex: 1,
    paddingRight: 8,
  },
  statsRow: {
    flexDirection: "row",
    marginBottom: 10,
  },
  statCell: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingRight: 6,
  },
  statIcon: {
    marginRight: 7,
  },
  statLabel: {
    fontSize: 10,
    color: "#6B7280",
  },
  statValue: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  statValueSmall: {
    fontSize: 11,
    fontWeight: "700",
    color: "#111827",
  },
  gaugeColumn: {
    alignItems: "center",
    justifyContent: "center",
  },
  fuelPillBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: -4,
    gap: 4,
  },
  fuelPillText: {
    fontSize: 10,
    fontWeight: "700",
    color: PRIMARY_GREEN,
  },
  fuelModalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "flex-end",
  },
  fuelModalCard: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    padding: 18,
    maxHeight: "85%",
  },
  fuelModalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  fuelModalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  fuelModalSubtitle: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },
  fuelCloseBtn: {
    padding: 4,
  },
  fuelSummaryRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 14,
  },
  fuelSummaryBox: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
  },
  fuelSummaryLabel: {
    fontSize: 11,
    color: "#6B7280",
  },
  fuelSummaryVal: {
    fontSize: 15,
    fontWeight: "700",
    color: PRIMARY_GREEN,
    marginTop: 2,
  },
  fuelModeRow: {
    flexDirection: "row",
    backgroundColor: "#F3F4F6",
    borderRadius: 10,
    padding: 3,
    marginBottom: 12,
  },
  fuelModeBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  fuelModeBtnActive: {
    backgroundColor: PRIMARY_GREEN,
  },
  fuelModeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#4B5563",
  },
  fuelModeTextActive: {
    color: "#FFFFFF",
  },
  fuelInputRow: {
    flexDirection: "row",
    marginBottom: 10,
  },
  fuelInputLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 4,
  },
  fuelInput: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
    color: "#111827",
  },
  fuelDateBtn: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 9,
    gap: 6,
  },
  fuelDateText: {
    fontSize: 12,
    color: "#111827",
    flex: 1,
  },
  fuelSaveBtn: {
    backgroundColor: PRIMARY_GREEN,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 4,
    marginBottom: 16,
  },
  fuelSaveBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  fuelHistoryTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },
  fuelEmptyHistory: {
    fontSize: 12,
    color: "#6B7280",
    textAlign: "center",
    paddingVertical: 16,
  },
  fuelHistoryRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  fuelHistoryBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  fuelHistoryBadgeText: {
    fontSize: 10,
    fontWeight: "700",
  },
  fuelHistoryLiters: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  fuelHistoryMeta: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 3,
  },
  gaugeContainer: {
    width: 94,
    height: 94,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  gaugeCenterText: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  gaugeSpeedValue: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
    lineHeight: 26,
  },
  gaugeSpeedUnit: {
    fontSize: 10,
    color: "#6B7280",
    fontWeight: "600",
  },
  bottomNav: {
    height: 60,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    paddingHorizontal: 6,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  navLabel: {
    fontSize: 10,
    color: "#6B7280",
    marginTop: 2,
    fontWeight: "500",
  },
  navLabelActive: {
    color: PRIMARY_GREEN,
    fontWeight: "700",
  },
  navCenterWrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  navCenterBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: PRIMARY_GREEN,
    alignItems: "center",
    justifyContent: "center",
    marginTop: -22,
    borderWidth: 3,
    borderColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 6,
  },
  drawerOverlay: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  drawerBackdrop: {
    flex: 1,
  },
  rightDrawer: {
    width: width * 0.78,
    backgroundColor: "#FFFFFF",
    height: "100%",
    paddingTop: 8,
  },
  drawerSearchRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  drawerSearchInput: {
    flex: 1,
    fontSize: 15,
    color: "#111827",
    paddingVertical: 4,
  },
  drawerRefreshBtn: {
    padding: 6,
  },
  drawerGroupHeader: {
    backgroundColor: PRIMARY_GREEN,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginHorizontal: 10,
    marginTop: 10,
    borderRadius: 4,
  },
  drawerGroupTitle: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
  drawerScroll: {
    flex: 1,
    paddingHorizontal: 10,
    marginTop: 6,
  },
  drawerVehicleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginBottom: 4,
  },
  drawerVehicleRowSelected: {
    backgroundColor: "#E5E7EB",
  },
  drawerVehicleLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  drawerVehicleName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  drawerStatusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  drawerStatusText: {
    fontSize: 10,
    fontWeight: "700",
  },
  drawerEmptyText: {
    textAlign: "center",
    color: "#6B7280",
    marginTop: 24,
    fontSize: 14,
  },
  dialogHeader: {
    alignContent: "center",
    backgroundColor: "transparent",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  dialogTitle: {
    margin: 5,
    color: "#1D6A89",
    fontSize: 20,
    fontFamily: "f_nxbold",
  },
  dialogDivider: {
    width: "100%",
    backgroundColor: "#eee",
    height: 1,
    marginTop: 5,
    marginBottom: 10,
  },
  dialogActions: {
    flexDirection: "row",
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  shareTitle: {
    color: "#000",
    fontFamily: "f_nxbold",
    textAlign: "center",
    fontSize: 16,
  },
  expiredOverlay: {
    position: "absolute",
    backgroundColor: "#fff",
    bottom: 0,
    top: 0,
    left: 0,
    right: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  expiredBtn: {
    marginTop: 20,
    alignSelf: "center",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 5,
  },
  expiredBtnText: {
    textAlign: "center",
    fontFamily: "f_nxlight",
    color: "#fff",
  },
});
