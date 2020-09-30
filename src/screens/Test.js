import React from 'react';
import { StyleSheet } from 'react-native';
import LottieView from 'lottie-react-native';
import { View } from 'react-native';
export default class BasicExample extends React.Component {
  render() {
    return <View>
    <LottieView source={require('../anim/loader.json')} autoPlay loop /> 
    </View>
  }
}