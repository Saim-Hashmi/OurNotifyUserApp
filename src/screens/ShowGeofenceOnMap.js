/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow
 */

import { Component } from "react";
import { View, Dimensions } from "react-native";
import { Box, Text } from "native-base";
import MapView, { Polygon } from "react-native-maps";
import AsyncStorage from "@react-native-async-storage/async-storage";
const width = Dimensions.get("window").width;

export default class ShowGeofenceOnMap extends Component {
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
    };
  }
  componentDidMount() {
    AsyncStorage.getItem("userdata").then((val) => {
      json = JSON.parse(val);
      this.setState({ userId: json.tid });
    });
  }
  UNSAFE_componentWillMount() {
    const { navigation } = this.props;
    const json = navigation.getParam("item", "{}");
    geofence = JSON.parse(json);
    latlng = [];
    geofence.coords.map((ll) => {
      latlng.push({
        latitude: parseFloat(ll.lat),
        longitude: parseFloat(ll.lng),
      });
    });

    this.setState({ pointOfInt: latlng });
  }
  render() {
    this.fit(this);
    return (
      <Box safeArea flex={1} bg="#052a7a">
        <View style={{ flex: 1 }}>
          <MapView
            ref={(map) => {
              this.map = map;
            }}
            style={{ flex: 1 }}
            region={{
              latitude: 25.375172,
              longitude: 68.348776,
              latitudeDelta: 0.0922,
              longitudeDelta: 0.0421,
            }}
          >
            <Polygon
              strokeWidth={2}
              strokeColor={"#1055A9"}
              coordinates={this.state.pointOfInt}
            />
          </MapView>
        </View>
      </Box>
    );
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
  fit(ref) {
    setTimeout(function () {
      //Put All Your Code Here, Which You Want To Execute After Some Delay Time.
      if (ref.map != null) {
        ref.map.fitToElements(true);
      }
    }, 200);
  }
}
