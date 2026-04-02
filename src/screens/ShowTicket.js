import React, { Component } from "react";
import {
  Text,
  View,
  Dimensions,
  ScrollView,
  RefreshControl,
} from "react-native";
import {
  Icon,
  ScrollView as NBScrollView,
  Button,
  Box,
  Fab,
  Spinner,
  VStack,
  HStack,
  Center,
  Divider,
} from "native-base";
import api from "../utils/api";
import Ionicons from "@expo/vector-icons/Ionicons";
import AsyncStorage from "@react-native-async-storage/async-storage";
const width = Dimensions.get("window").width;
import AutoHeightImage from "react-native-auto-height-image";
import moment from "moment";
export default class ShowTicket extends Component {
  // #1055A9
  static navigationOptions = {
    header: null,
  };

  constructor() {
    super();
    this.state = {
      dialogVisible: false,
      progressVisible: false,
      tickets: [],
      userId: "",
      refreshing: false,
      index: 0,
      lang: null,
    };
  }
  _onRefresh = () => {
    this.setState({ refreshing: true });
    AsyncStorage.getItem("userdata").then((val) => {
      const json = JSON.parse(val);
      this.setState({ userId: json.id });
      this.getTickets(this, json.id);
    });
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
      const json = JSON.parse(val);
      this.setState({ userId: json.id });
      this.getTickets(this, json.id);
    });
  }
  render() {
    let Value = this.state.lang;
    return (
      <Box safeArea flex={1} bg="#052a7a">
        <Box alignItems="center" mb={5} bg="#063085" pb={3}>
          <AutoHeightImage
            width={width - 200}
            style={{ resizeMode: "contain", marginTop: 35 }}
            source={require("../imgs/ournotify_ovl.png")}
          ></AutoHeightImage>
        </Box>

        {this.state.index == 0 ? (
          <View>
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
            <View
              style={{
                backgroundColor: "#fff",
                width: "45%",
                height: 2,
                marginTop: 10,
                marginLeft: 10,
                alignSelf: Value ? "flex-end" : "flex-start",
              }}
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
              Hyderabad: Office: 03, First floor Salman Towers, Opposite Royal
              Taj Hotel, Autobahn Road Hyderabad.{" "}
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
          </View>
        ) : (
          <NBScrollView
            flex={1}
            refreshControl={
              <RefreshControl
                refreshing={this.state.refreshing}
                onRefresh={this._onRefresh}
              />
            }
          >
            <Text
              style={{
                textAlign: "center",
                color: "#fff",
                fontFamily: "f_nxbold",
                fontSize: 18,
              }}
            >
              {" "}
              {api.print("MyTickets", Value)}
            </Text>
            {this.state.progressVisible && (
              <Center flex={1} mt={4}>
                <Spinner color="white" />
              </Center>
            )}
            {this.displayPackages(this, this.state.tickets, Value)}
          </NBScrollView>
        )}
        <Fab
          renderInPortal={false}
          shadow={2}
          size="sm"
          onPress={() => {
            if (this.state.index == 0) {
              this.setState({ index: 1 });
            } else {
              this.props.navigation.navigate("Addticket");
            }
          }}
          icon={
            this.state.index == 0 ? (
              <Text style={{ fontSize: 10, color: "white" }}>
                {api.print("ViewTicket", Value)}
              </Text>
            ) : (
              <Icon as={Ionicons} name="add" color="white" />
            )
          }
        />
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
    );
  }

  getTickets(ref, user_id) {
    this.setState({ progressVisible: true });
    var myParams = "tab=showtickets&user_id=" + user_id;
    console.log(myParams);
    var http = new XMLHttpRequest();
    var url =
      "http://ournotify.com/app_service/final_service.php?user_key=ournotify&user_password=umMu6BEAw3Yf";
    http.open("POST", url, true);
    http.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    http.onreadystatechange = function () {
      //Call a function when the state changes.

      if (http.readyState == 4 && http.status == 200) {
        console.log(http.response);
        // alert(http.response);

        // this.setState({refreshing: true});
        // ref.setState({progressVisible:false})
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
          console.warn("JSON Parse Error in ShowTicket.js", e, http.response);
          return;
        }
        if (ojson.status == "0") {
          ref.setState({
            progressVisible: false,
            tickets: ojson.data,
            refreshing: false,
          });
        }
      }
    };
    http.send(myParams);
  }

  displayPackages(ref, list, Value) {
    return list.map((item, index) => {
      let status = null;
      if (item.status == "0") {
        status = (
          <Text
            style={{ color: "#e67e22", fontFamily: "f_nxlight", fontSize: 12 }}
          >
            {api.print("Pending", Value)}
          </Text>
        );
      }
      if (item.status == "1") {
        status = (
          <Text
            style={{ color: "#3498db", fontFamily: "f_nxlight", fontSize: 12 }}
          >
            {api.print("Processing", Value)}
          </Text>
        );
      }
      if (item.status == "2") {
        status = (
          <Text
            style={{ color: "#2ecc71", fontFamily: "f_nxlight", fontSize: 12 }}
          >
            {api.print("Resolved", Value)}
          </Text>
        );
      }

      return (
        <View key={index}>
          <View style={{ padding: 10 }}>
            <Text
              style={{
                color: "#fff",
                fontSize: 20,
                fontFamily: "f_nxlight",
                textAlign: Value ? "right" : "left",
              }}
            >
              {item.subject}
            </Text>

            <Text style={{ color: "#fff", fontFamily: "f_nxlight" }}>
              {api.print("Details", Value)}: {item.details}{" "}
            </Text>
            <Text
              style={{
                color: "#fff",
                fontFamily: "f_nxlight",
                textAlign: Value ? "right" : "left",
              }}
            >
              {moment(
                moment(item.dated, "YYYY-MM-DD HH:mm:ss").toDate(),
              ).format("DD-MMM-YYYY hh:mm a")}
            </Text>

            {Value ? (
              <View style={{ position: "absolute", left: 15, top: 10 }}>
                {status}
              </View>
            ) : (
              <View style={{ position: "absolute", right: 15, top: 10 }}>
                {status}
              </View>
            )}
          </View>

          <Divider bg="#ccc" mx={2} my={2} />
        </View>
      );
    });
  }
}
