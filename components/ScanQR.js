import React from 'react';
import {
    StyleSheet,
    View,
    Image,
    Dimensions,
    Animated,
    Text,
    Alert,
    Vibration,
} from 'react-native';

import Config from './common/Config';
import Styles from './common/Styles';
import Header from './common/Header';

import { RNCamera as Camera } from 'react-native-camera';
import ApiConn from './services/ApiConn';
import LoadingPopup from './common/LoadingPopup';

export default class ScanQR extends React.Component {

    readyForNewBarCode = true;

    state = {
        refreshing: false,
        showCamera: true,
    };

    componentDidMount() {
        Config.log(3, "ScanQR: componentDidMount.");

        this.focusListener = this.props.navigation.addListener('willFocus', this.componentFocusing);
        this.blurListener = this.props.navigation.addListener('willBlur', this.componentBlurring);
    }

    componentWillUnmount() {
        Config.log(3, "ScanQR: componentWillUnmount.");

        this.focusListener.remove();
        this.blurListener.remove();
    }

    componentFocusing = () => {
        Config.log(3, "ScanQR: componentFocusing.");

        this.readyForNewBarCode = true;
        this.setState({ refreshing: false, });
    }

    componentBlurring = () => {
        Config.log(3, "ScanQR: componentBlurring.");

        this.readyForNewBarCode = false;
        this.setState({ refreshing: true, });
    }

    handleBarCodeRead(evt) {
        // Config.log(3, "ScanQR: handleBarCodeRead: evt:", evt);

        if (this.readyForNewBarCode) {  // Quickly handle duplicate events.
            this.readyForNewBarCode = false;

            if (Config.exists('data', evt)) {
                Config.log(5, "ScanQR: handleBarCodeRead: data:", evt.data);

                this.setState({ refreshing: true, });

                Vibration.vibrate();

                let jsonObj = null;

                try { jsonObj = JSON.parse(evt.data); }
                catch (e) { Config.log(1, "ScanQR: handleBarCodeRead: Invalid QR Code: item:", evt.data); }

                if (jsonObj !== null && Config.exists('receipt_code', jsonObj)) {  // QR Code needs to contain JSON and a receipt_code property.
                    this.markPickedUp(jsonObj.receipt_code);
                }
                else {
                    this.setState({ refreshing: false, });

                    Alert.alert(
                        Config.i18n("scanQRInvalidCodeTitle"),
                        Config.i18n("scanQRInvalidCodeText") + ((Config.LOG_LEVEL >= 5) ? `\n\nScanned: [${evt.data}].` : ""),
                        [
                            {
                                text: Config.i18n("alertOk"),
                                onPress: () => { this.readyForNewBarCode = true; },  // Reset the data field to allow for another scan.
                                style: 'cancel'
                            },
                        ]
                    );
                }
            }
            else {
                Config.log(5, "ScanQR: handleBarCodeRead: no data in event.");
                this.readyForNewBarCode = true;
            }
        }
    }

    markPickedUp(receipt_code) {
        Config.log(3, "ScanQR: markPickedUp.");
        Config.log(5, "ScanQR: markPickedUp: marking: receipt_code:", receipt_code);

        ApiConn.pickupOrderByReceiptCode(receipt_code)
            .then(() => {
                Config.log(5, "ScanQR: markPickedUp: SUCCESS.");

                ApiConn.getListOfOffers(new Date(), []);  // Force new list of templates!
                ApiConn.getOfferByReceipt(receipt_code)
                    .then((item) => {
                        Config.log(5, "ScanQR: markPickedUp: getOfferByReceipt: item:", item);

                        this.setState({ refreshing: false, });
                        this.readyForNewBarCode = true;  // Reset the data field to allow for another scan.

                        this.props.navigation.navigate("OfferDetail", { item: item, });  // Go to the details page with the info!
                    })
                    .catch((error) => {
                        this.setState({ refreshing: false, });
                        this.readyForNewBarCode = true;  // Reset the data field to allow for another scan.

                        Config.log(1, "ScanQR: markPickedUp: getOfferByReceipt ERROR:", error);
                    });

                // this.setState({ refreshing: false, });

                // Alert.alert(Config.i18n("scanQRSuccessTitle"), Config.i18n("scanQRSuccessText"));

                // this.props.navigation.goBack();  // Go back to the template list!
            })
            .catch((error) => {
                Config.log(1, "ScanQR: markPickedUp: ERROR:", error);

                this.setState({ refreshing: false, });

                Alert.alert(
                    Config.i18n("scanQRPickupErrorTitle"),
                    Config.i18n("scanQRPickupErrorText"),
                    [
                        {
                            text: Config.i18n("alertOk"),
                            onPress: () => { this.readyForNewBarCode = true; },  // Reset the data field to allow for another scan.
                            style: 'cancel'
                        },
                    ]
                );
            });
    }

    renderCamera() {
        return (
            <Camera
                style={styles.camera}
                type={Camera.Constants.Type.back}
                // flashMode={Camera.Constants.FlashMode.on}
                onBarCodeRead={(evt) => this.handleBarCodeRead(evt)}
                barCodeTypes={[Camera.Constants.BarCodeType.qr]}
                // onGoogleVisionBarcodesDetected={({ barcodes }) => {
                //     // console.log(barcodes)
                //     alert("Barcode Found! \nType: " + barcodes[0].type + "\nData: " + barcodes[0].data);
                // }}
                permissionDialogTitle={Config.i18n("alertCameraPermissionTitle")}
                permissionDialogMessage={Config.i18n("alertCameraPermissionText")}
            // ratio={"16:9"}
            // {...this.props.cameraProps}
            >
                <View style={styles.rectangleContainer}>
                    <View style={[styles.rectangle, this.props.markerStyle ? this.props.markerStyle : null]}>
                        <SweepingLine
                            style={{
                                width: '100%',
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                borderBottomWidth: 1,
                                borderBottomColor: 'red',
                                // backgroundColor: 'red',
                            }}
                            maxHeight={246}>
                        </SweepingLine>
                    </View>
                </View>
            </Camera>
        );
    }

    render() {
        let loadingPopup = null;
        if (this.state.refreshing) {
            loadingPopup = (<LoadingPopup />);
        }

        return (
            <View style={Styles.common.mainContainer}>
                {/* <Header left="back" title={Config.i18n("scanQRCodeTitle")} /> */}
                <Header title={Config.i18n("scanQRCodeTitle")} />
                <View style={[Styles.common.mainBody, styles.mainBody]}>
                    {/* <Image
                        style={styles.topLogo}
                        resizeMode='contain'
                        source={Config.images.damogoLogo} /> */}
                    {!this.state.refreshing && this.renderCamera()}
                </View>
                {loadingPopup}
            </View>
        );
    }
}

const styles = StyleSheet.create({
    mainBody: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'black',
        // borderWidth: 2, borderColor: 'red',
    },
    topLogo: {
        height: 60,
        width: 150,
        marginTop: 20,
        // borderWidth: 1, borderColor: 'red',
    },
    camera: {
        flex: 1,
        // justifyContent: 'flex-end',
        // alignItems: 'center',
        // justifyContent: 'center',
        // backgroundColor: 'transparent',
        // width: '100%',
        // height: Dimensions.get('window').width,
        // height: Dimensions.get('window').height,
        // height: '100%',
        width: Dimensions.get('window').width,
        // borderWidth: 2, borderColor: 'red',
    },
    rectangleContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent',
        position: 'relative',
    },
    rectangle: {
        height: 250,
        width: 250,
        borderWidth: 2,
        borderColor: Styles.colors.backgroundBlue,
        backgroundColor: 'transparent',
    },
});

class SweepingLine extends React.Component {
    state = {
        height: new Animated.Value(1),
    }

    componentDidMount() {
        Config.log(3, "SweepingLine: componentDidMount: this.props.maxHeight:", this.props.maxHeight);
        this.startSweep(parseInt(this.props.maxHeight));
    }

    startSweep(inLimit) {
        Animated.timing(
            this.state.height,
            {
                toValue: inLimit,
                // toValue: 100,
                duration: 2000,
                useNativeDriver: true,  // The react-native bridge is too slow!
            }
        ).start(() => {
            if (inLimit === 1) this.startSweep(parseInt(this.props.maxHeight));
            else this.startSweep(1);
        });
    }

    render() {
        return (
            <Animated.View style={{
                ...this.props.style,
                transform: [{ translateY: this.state.height, }],
                // height: this.state.height,  // The react-native bridge is too slow!
                // height: 100,
            }} >
                {this.props.children}
            </Animated.View>
        );
    }
}