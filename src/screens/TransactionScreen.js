import React from 'react';
import { AsyncStorage, StyleSheet, Text, View, Image, Dimensions, StatusBar, TouchableOpacity, KeyboardAvoidingView, Keyboard } from 'react-native';
import AutoHeightImage from 'react-native-auto-height-image';
import { Item, Input, Content, Container, Form, Button, Icon, Spinner, Root, Toast, Picker, Textarea } from 'native-base';
import { ProgressDialog } from 'react-native-simple-dialogs';
import Constants from 'expo-constants';
import * as Font from 'expo-font';
import {
    BallIndicator,
    BarIndicator,
    DotIndicator,
    MaterialIndicator,
    PacmanIndicator,
    PulseIndicator,
    SkypeIndicator,
    UIActivityIndicator,
    WaveIndicator,
} from 'react-native-indicators';
const width = Dimensions.get('window').width
import api from '../utils/api'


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

    componentWillMount() {
        let item = this.props.navigation.getParam('item', "")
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

            json = JSON.parse(val)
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
        if (!this.state.fontLoaded) return <View />
        return (
            <Root style={{ paddingTop: 20 }}>
                <KeyboardAvoidingView style={{ flex: 1 }} behavior='padding'>
                    <Container style={styles.container}>
                        <StatusBar
                            backgroundColor="#F27368"
                            barStyle="light-content"
                        />

                        <Image style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }} source={require('../imgs/blue_grad.png')}></Image>

                        <View style={{ alignItems: 'center', marginBottom: 20 }}>


                            <AutoHeightImage
                                width={width - 200}
                                style={{ resizeMode: 'contain', marginTop: 35, }} source={require('../imgs/ournotify_ovl.png')}></AutoHeightImage>

                        </View>




                        <Content showsVerticalScrollIndicator={false}>

                            <Image source={{ uri: 'http://ournotify.com/' + this.state.item.image }}
                                style={{ resizeMode: 'contain', width: '100%', height: 120, alignSelf: 'center', marginTop: 20, marginBottom: 3 }}
                            />

                            <Text style={{ textAlign: 'center', fontFamily: 'f_bold', color: '#fff', fontSize: 20 }}>{this.state.item.name}</Text>
                            <Text style={{ textAlign: 'center', fontFamily: 'f_light', color: '#fff', fontSize: 18 }}>{this.state.item.details.replace("<br/>", " ")}</Text>
                            {/* <Text style={{ textAlign: 'center', fontFamily: 'f_light', color: '#fff', fontSize: 20 }}>{this.state.item.accno}</Text> */}
                            <Text style={{ textAlign: 'center', color: '#fff', fontSize: 18 }}>{api.print('Package', Value)} : {600 * parseInt(this.state.account_id)}</Text>

                            <View style={{ width: '85%', alignSelf: 'center', marginTop: 5, }}>
                                <Item picker style={{ backgroundColor: '#fff', borderRadius: 10 }}>
                                    <Picker
                                        mode="dropdown"
                                        iosIcon={<Icon name="ios-arrow-down-outline" />}
                                        style={{ width: '80%' }}
                                        placeholder="Select Package"
                                        placeholderStyle={{ color: "#ffffff" }}
                                        placeholderIconColor="#ffffff"
                                        selectedValue={this.state.account_id}
                                        onValueChange={(value, i) => (this.setState({ account_id: value, }))}
                                    >
                                        <Picker.Item key='3' label={api.print('Month3', Value)} value='3' />
                                        <Picker.Item key='6' label={api.print('Month6', Value)} value='6' />
                                        <Picker.Item key='12' label={api.print('Month12', Value)} value='12' />

                                    </Picker>
                                </Item>
                            </View>

                            <Item regular style={{ borderRadius: 10, backgroundColor: '#ffffff', marginTop: 10, width: '85%', alignSelf: 'center' }}>
                                <Input value={this.state.trans_no} style={{ fontFamily: 'f_nxlight', fontSize: 15, paddingRight: 40 }} placeholder={api.print('EnterTxId', Value)} onChangeText={trans_no => this.setState({ trans_no })} />
                            </Item>

                            <Item regular style={{ borderRadius: 10, backgroundColor: '#ffffff', marginTop: 10, width: '85%', alignSelf: 'center' }}>
                                <Textarea placeholder={api.print('EnterVehicleno', Value)}
                                    multiline
                                    value={this.state.vehicle_desc}
                                    style={{ fontFamily: 'f_nxlight', height: 80, width: '85%', paddingTop: 10, }}
                                    onChangeText={
                                        vehicle_desc => this.setState({ vehicle_desc })
                                    }
                                />
                            </Item>


                            <Button block onPress={() => { this.submitTx(this) }} style={{ borderRadius: 7, backgroundColor: '#ffbe2f', marginTop: 30, width: '85%', alignSelf: 'center', marginBottom: 10 }}>
                                <Text style={{ color: '#000', fontFamily: 'f_nxlight', }}>{api.print('Submit', Value)}</Text>
                            </Button>


                        </Content>
                        <Button transparent onPress={() => {

                            this.props.navigation.goBack()

                        }} style={{ position: 'absolute', top: 35,left:0 }}>
                            <Icon style={{ color: '#fff' }} name='arrow-back'> </Icon>
                        </Button>
                    </Container>
                </KeyboardAvoidingView>
            </Root>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
    },
});
