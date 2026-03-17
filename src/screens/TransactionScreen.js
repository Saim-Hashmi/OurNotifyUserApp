import React from 'react';
import {  StyleSheet, Text, View, Image, Dimensions, StatusBar, KeyboardAvoidingView, Keyboard, Platform } from 'react-native';
import AutoHeightImage from 'react-native-auto-height-image';
import { Icon, Input, ScrollView, Button, Box, List, Spinner, Toast, HStack, VStack, Center, Heading, Select, TextArea, Spacer } from 'native-base';
import * as Font from 'expo-font';
import AsyncStorage from '@react-native-async-storage/async-storage';
const width = Dimensions.get('window').width
import api from '../utils/api'
import Ionicons from '@expo/vector-icons/Ionicons';


import Axios from 'axios';

export default class TransactionScreen extends React.Component {
    constructor() {
        super()
        this.state = {
            item: [],
            account_id: 3,
            userId: '',
            trans_no: '',
            vehicle_desc: '',
            lang: false,
        }
    }

    UNSAFE_componentWillMount() {
        let item = this.props.route.params?.item || ""
        this.setState({ item: item })


        AsyncStorage.getItem("language").then((val) => {
            if (val != null) {
                var parse = JSON.parse(val)
                this.setState({
                    lang: parse
                })
            }
        })

    }

    componentDidMount() {
        Font.loadAsync({
            "f_bold": require('../../assets/fonts/Cairo-Bold.ttf'),
            "f_nxbold": require('../../assets/fonts/Nexa_bold.otf'),
            "f_nxlight": require('../../assets/fonts/Nexa_Light.otf'),
            "f_regular": require('../../assets/fonts/Cairo-Regular.ttf'),
            "f_light": require('../../assets/fonts/Cairo-Light.ttf'),

        }).then(() => {
            this.setState({ fontLoaded: true })
        })

        AsyncStorage.getItem("userdata").then((val) => {

            const json = JSON.parse(val)
            console.log('Device:==>> ' + val);
            this.setState({ userId: json.id })

        })
    }


    submitTx(ref) {
        Keyboard.dismiss()
        const { userId, vehicle_desc, account_id, trans_no } = ref.state
        if (trans_no == '') {
            alert('invalid Transection ID');
        }


        url = ''
        if (account_id == 3) {
            url = 'http://ournotify.com/administration/service.php?tab=subscribe&user_id=' + userId +
                '&vehicle_desc=' + vehicle_desc + '&account_id=1&trans_no=' + trans_no
        } else if (account_id == 6) {
            url = 'http://ournotify.com/administration/service.php?tab=subscribe&user_id=' + userId +
                '&vehicle_desc=' + vehicle_desc + '&account_id=2&trans_no=' + trans_no
        } else if (account_id == 10) {
            url = 'http://ournotify.com/administration/service.php?tab=subscribe&user_id=' + userId +
                '&vehicle_desc=' + vehicle_desc + '&account_id=3&trans_no=' + trans_no
        }

        console.log(url);

        if (vehicle_desc != '' && trans_no != '') {
            Axios.get(url)
                .then(function (response) {
                    console.log(JSON.stringify(response.data));


                    if (response.data.status == 1) {
                        ref.setState({ account_id: 3, trans_no: '', vehicle_desc: '' })
                    }

                })
                .catch(function (error) {
                    console.log(error);
                });
        }


    }


    render() {
        let Value = this.state.lang
        if (!this.state.fontLoaded) return <Box flex={1} bg="white" />
        return (
            <Box flex={1} pt={5}>
                <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                    <Box flex={1} bg="#052a7a">
                        <StatusBar
                            backgroundColor="#F27368"
                            barStyle="light-content"
                        />

                        <Image style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }} source={require('../imgs/blue_grad.png')}></Image>

                        <Box alignItems="center" mb={5}>
                            <AutoHeightImage
                                width={width - 200}
                                style={{ resizeMode: 'contain', marginTop: 35, }} source={require('../imgs/ournotify_ovl.png')}></AutoHeightImage>

                        </Box>




                        <ScrollView showsVerticalScrollIndicator={false} flex={1}>

                            <Image source={{ uri: 'http://ournotify.com/' + (this.state.item.image?.startsWith('/') ? this.state.item.image.substring(1) : this.state.item.image) }}
                                style={{ resizeMode: 'contain', width: '100%', height: 120, alignSelf: 'center', marginTop: 20, marginBottom: 3 }}
                            />

                            <Text style={{ textAlign: 'center', fontFamily: 'f_bold', color: '#fff', fontSize: 20 }}>{this.state.item.name}</Text>
                            <Text style={{ textAlign: 'center', fontFamily: 'f_light', color: '#fff', fontSize: 18 }}>{this.state.item.details.replace("<br/>", " ")}</Text>
                            {/* <Text style={{ textAlign: 'center', fontFamily: 'f_light', color: '#fff', fontSize: 20 }}>{this.state.item.accno}</Text> */}
                            <Text style={{ textAlign: 'center', color: '#fff', fontSize: 18 }}>{api.print('Package', Value)} : {600 * parseInt(this.state.account_id)}</Text>

                            <VStack space={4} px={5} mt={5}>
                                <Box bg="white" rounded="md" px={3}>
                                    <Select
                                        selectedValue={this.state.account_id}
                                        minWidth="200"
                                        accessibilityLabel="Select Package"
                                        placeholder="Select Package"
                                        _selectedItem={{
                                            bg: "teal.600",
                                            endIcon: <Icon as={Ionicons} name="chevron-down" size="5" />
                                        }}
                                        onValueChange={value => this.setState({ account_id: value })}
                                    >
                                        <Select.Item label={api.print('Month3', Value)} value="3" />
                                        <Select.Item label={api.print('Month6', Value)} value="6" />
                                        <Select.Item label={api.print('Month12', Value)} value="12" />
                                    </Select>
                                </Box>

                                <Box bg="white" rounded="md" px={3}>
                                    <Input
                                        value={this.state.trans_no}
                                        variant="unstyled"
                                        style={{ fontFamily: 'f_nxlight', fontSize: 15 }}
                                        placeholder={api.print('EnterTxId', Value)}
                                        onChangeText={trans_no => this.setState({ trans_no })}
                                    />
                                </Box>

                                <Box bg="white" rounded="md" px={3}>
                                    <TextArea
                                        placeholder={api.print('EnterVehicleno', Value)}
                                        multiline
                                        value={this.state.vehicle_desc}
                                        variant="unstyled"
                                        style={{ fontFamily: 'f_nxlight', height: 80, paddingTop: 10 }}
                                        onChangeText={vehicle_desc => this.setState({ vehicle_desc })}
                                    />
                                </Box>

                                <Button
                                    onPress={() => { this.submitTx(this) }}
                                    bg="#ffbe2f"
                                    rounded="md"
                                    mt={4}
                                    mb={10}
                                >
                                    <Text style={{ color: '#000', fontFamily: 'f_nxlight' }}>{api.print('Submit', Value)}</Text>
                                </Button>
                            </VStack>
                        </ScrollView>
                        <Button variant="unstyled" onPress={() => {

                            this.props.navigation.goBack()

                        }} style={{ position: 'absolute', top: 35, left: 0 }}>
                            <Icon as={Ionicons} name='arrow-back' color="white" />
                        </Button>
                    </Box>
                </KeyboardAvoidingView>
            </Box>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
    },
});
