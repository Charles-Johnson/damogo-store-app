import React from 'react';
import {
    StyleSheet,
    View,
    Text,
    Image,
    TouchableOpacity,
    ImageEditor,
} from 'react-native';

import { RNCamera as Camera } from 'react-native-camera';

import Config from './common/Config';
import Styles from './common/Styles';
import Header from './common/Header';

export default class CameraPic extends React.Component {

    takePicture = async function () {
        if (this.camera) {
            const options = {
                width: 300,
                quality: 0.5,  // (float between 0 to 1.0). This property is used to compress the output jpeg file with 1 meaning no jpeg compression will be applied. If no value is specified quality:1 is used.
                base64: false,  // (boolean true or false) Use this with true if you want a base64 representation of the picture taken on the return data of your promise. If no value is specified base64:false is used.
                forceUpOrientation: true,  //  (iOS only, boolean true or false). This property allows to force portrait orientation based on actual data instead of exif data.
                fixOrientation: true, // (android only, boolean true or false) Use this with true if you want to fix incorrect image orientation (can take up to 5 seconds on some devices). Do not provide this if you only need EXIF based orientation.
            };
            const data = await this.camera.takePictureAsync(options);
            Config.log(5, "CameraPic: takePicture: data:", data);

            this.props.navigation.goBack();
            this.props.navigation.state.params.uriPicHandler(data.uri);  // Call the callback, sent in navigation params.

            // Resize the picture.
            const cropData = {
                // By cropping from (0, 0) to (imgWidth, imgHeight), we maintain the original image's dimensions.
                offset: { x: 0, y: 0 },
                size: { width: data.width, height: data.height },

                // Use the displaySize option to specify the new image size
                displaySize: { width: Config.RESIZED_WIDTH, height: Config.RESIZED_HEIGHT },
                resizeMode: 'contain',
            };

            ImageEditor.cropImage(data.uri, cropData, (resizedUri) => {
                Config.log(5, "CameraPic: takePicture: cropImage:", resizedUri);
                if (Config.exists('navigation', this.props) && Config.exists('uriPicHandler', this.props.navigation.state.params)) {
                    this.props.navigation.goBack();
                    this.props.navigation.state.params.uriPicHandler(resizedUri);  // Call the callback, sent in navigation params.
                }
            }, (error) => {
                Config.log(1, "CmaeraPic: takePicture: cropImage: ERROR: Error resizing image: ", error.getMessage());
            });
        }
    };

    render() {
        return (
            <View style={Styles.common.mainContainer}>
                <Header left="back" title="Camera" />
                <View style={[Styles.common.mainBody, styles.mainBody]}>
                    <Image
                        style={styles.topLogo}
                        resizeMode='contain'
                        source={Config.images.damogoLogo} />
                    <Camera
                        ref={ref => { this.camera = ref; }}
                        style={styles.preview}
                        type={Camera.Constants.Type.back}
                        // flashMode={Camera.Constants.FlashMode.on}
                        permissionDialogTitle={'Permission to use camera'}
                        permissionDialogMessage={'We need your permission to use your camera phone'}
                    />
                    <View style={{ flex: 0, flexDirection: 'row', justifyContent: 'center', }}>
                        <TouchableOpacity style={styles.capture} onPress={() => this.takePicture()} >
                            <Text style={styles.captureText}>SNAP</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    mainBody: {
        flex: 1,
        backgroundColor: Styles.colors.backgroundWhite,
    },
    topLogo: {
        height: 60,
        width: 150,
        marginTop: 20,
        // borderWidth: 1, borderColor: 'red',
    },
    preview: {
        flex: 1,
        // justifyContent: 'flex-end',
        alignItems: 'center',
        width: '100%',
    },
    capture: {
        flex: 0,
        backgroundColor: Styles.colors.backgroundBlue,
        paddingVertical: 15,
        paddingHorizontal: 20,
        borderRadius: 5,
        alignSelf: 'center',
        margin: 20,
    },
    captureText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 16,
        color: Styles.colors.textWhite,
    }
});