import React from 'react';
import {
    StyleSheet,
    // KeyboardAvoidingView,
    View,
    ScrollView,
    Text,
    // TextInput,
    Image,
    TouchableOpacity,
    Dimensions,
    Alert,
    BackHandler,
} from 'react-native'

import { NavigationActions } from 'react-navigation';
import ImagePicker from 'react-native-image-picker';

import Config from './common/Config';
import Styles from './common/Styles';
import Header from './common/Header';
import LoadingPopup from './common/LoadingPopup';

import ApiConn from './services/ApiConn';
import DGTextInput from './common/DGTextInput';

export default class ProfileSettings extends React.Component {
    static navigationOptions = { header: null, }

    constructor(props) {
        super(props);

        this.state = {
            // Fill with values from Config.
            store_name: Config.storeName,
            owner_name: Config.owner_name,
            description: Config.description,
            postal_address: Config.postal_address,
            phone_num: Config.phone_num,
            homepage: Config.homepage,
            open_hours: Config.open_hours,
            open_days: Config.open_days,
            image_path: Config.image_path,

            refreshing: false,  // For spinner while saving template.
        }

        this.changesMade = false;
    }

    componentDidMount() {
        BackHandler.addEventListener('hardwareBackPress', this.handleBackPress);
    }

    componentWillUnmount() {
        BackHandler.removeEventListener('hardwareBackPress', this.handleBackPress);
    }

    // When the user clicks on the image to change it.
    changeImage = () => {
        Config.log(3, "ProfileSettings: changeImage.");

        // const options = {
        //     title: Config.i18n("selectImage"),
        //     // customButtons: [{ name: 'fb', title: 'Choose Photo from Facebook' }],
        //     storageOptions: {
        //         skipBackup: true,
        //         path: 'damogo',
        //         waitUntilSaved: true,  // Without this, IOS pukes and doesn't send anything for POST or FILE.
        //         cameraRoll: true,  // Without this, IOS pukes and doesn't send anything for POST or FILE.
        //     },
        //     maxWidth: Config.UPLOAD_IMAGE_MAX_WIDTH,
        //     maxHeight: Config.UPLOAD_IMAGE_MAX_HEIGHT,
        //     quality: Config.UPLOAD_IMAGE_QUALITY,
        //     noData: true,
        // };

        // ImagePicker.showImagePicker(options, (response) => {
        //     // ImagePicker.launchImageLibrary(options, (response) => {
        //     Config.log(5, "ProfileSettings: changeImage: showImagePicker: response:", response);

        //     if (response.didCancel) {
        //         Config.log(5, "ProfileSettings: changeImage: showImagePicker: cancelled.");
        //     }
        //     else if (response.error) {
        //         Config.log(3, "ProfileSettings: changeImage: showImagePicker: Error: ", response.error);
        //     }
        //     else {
        //         // All went well -- the user chose or took a pic
        //         // const source = { uri: response.uri };

        //         // You can also display the image using data:
        //         // const source = { uri: 'data:image/jpeg;base64,' + response.data };
        //         this.changesMade = true;

        //         ApiConn.sendPic(response)
        //             .then((results) => {
        //                 Config.log(5, "ProfileSettings: changeImage: SUCCESS. New image URL: ", results[0]);

        //                 this.setState({
        //                     refreshing: false,
        //                     image_path: results[0],
        //                 });

        //                 // this.props.navigation.goBack();  // Go back to the template list!
        //                 // ApiConn.getListOfTemplates();  // Force new list of templates!
        //             })
        //             .catch((error) => {
        //                 // this.setState({ refreshing: false, });
        //                 Config.log(1, "ProfileSettings: changeImage: ERROR:", error);
        //             });
        //     }
        // });
    }

    saveProfilePressed = () => {
        Config.log(5, "ProfileSettings: saveProfilePressed: this.state:", this.state);

        if (this.state.description.length > 200) {
            Alert.alert(Config.i18n("alertProfileDescTooLongTitle"), Config.i18n("alertProfileDescTooLongText"));
            return;
        }

        this.setState({ refreshing: true, });  // Start the spinner!

        ApiConn.updateStoreProfile(this.state)
            .then(() => {
                this.setState({ refreshing: false, });  // Stop the spinner!

                Alert.alert(Config.i18n("alertProfileSavedTitle"), Config.i18n("alertProfileSavedText"));
                // this.props.navigation.navigate("SplashScreen");
                Config.mainNavigation.reset([NavigationActions.navigate({ routeName: "SplashScreen" })], 0);
            })
            .catch((error) => {
                Config.log(1, "ProfileSettings: saveProfilePressed: updateStoreProfile: CATCH: ERROR:", error);

                this.setState({ refreshing: false, });
                Alert.alert(Config.i18n("alertNoChangesTitle"), Config.i18n("alertNoChangesText"));
            });
    }

    handleBackPress = () => {  // Need to use the arrow here, as it is passed for both adding and removing as an event handler.
        Config.log(3, "ProfileSettings: backPressed.");

        Config.log(5, "ProfileSettings: backPressed: this.changesMade:", this.changesMade);
        if (this.changesMade) {
            Alert.alert(
                Config.i18n("alertChangesMadeTitle"),
                Config.i18n("alertChangesMadeText"),
                [
                    {
                        text: Config.i18n("alertDiscard"), onPress: () => {
                            Config.log(5, "ProfileSettings: handleBackPress: Cancelled.");
                            this.props.navigation.goBack();
                        }
                        , style: 'cancel'
                    },
                    {
                        text: Config.i18n("alertSave"), onPress: async () => {
                            Config.log(5, "ProfileSettings: handleBackPress: Saving!");
                            this.saveProfilePressed();
                        }
                    },
                ]);
        }
        else {
            this.props.navigation.goBack();
        }

        return true;  // Need this for the BackHandler to not propagate.
    }

    renderStandardInput(inLabel, inPlaceholder, inStateName, editable, maxLen, multiline, height) {
        Config.log(5, "ProfileSettings: renderStandardInput: inLabel:", inLabel, "inStateName:", inStateName, "editable:", editable);

        if (typeof editable === "undefined" || editable === "") editable = true;
        if (typeof maxLen === "undefined" || maxLen === 0) maxLen = 50;
        if (typeof multiline === "undefined" || multiline === "") multiline = false;
        // if (typeof height === "undefined" || height === 0) height = true;

        let editableBackground = { backgroundColor: Styles.colors.backgroundWhite, };
        if (!editable) editableBackground = { backgroundColor: Styles.colors.lightGrey, };

        return (
            <View style={styles.inputRowWrapper}>
                <View style={styles.inputLabelWrapper}>
                    <Text style={styles.inputLabel}>{inLabel}</Text>
                </View>
                <DGTextInput
                    style={styles.inputText}
                    placeholder={inPlaceholder}
                    placeholderTextColor={Styles.colors.textInputPlaceholder}
                    underlineColorAndroid="transparent"
                    onChangeText={(inStr) => {
                        this.changesMade = true;
                        let newState = {};  // Awkward, but to make the assignment dynamic.
                        newState[inStateName] = inStr;
                        this.setState(newState);
                    }}
                    value={this.state[inStateName]}
                    editable={editable}
                    maxLength={maxLen}
                    multiline={multiline}
                />
            </View>
        );
    }

    render() {
        Config.log(5, "ProfileSettings: render: Config:", Config, "this.state:", this.state);

        let loadingIcon = null;
        if (this.state.refreshing) {
            loadingIcon = (<LoadingPopup />);
        }

        const thisName = this.props.navigation.state.params.name;
        Config.log(5, "ProfileSettings: render: thisName:", thisName);

        let thisPic = Config.images.noFoodPic;
        if (this.state.image_path !== "") thisPic = { uri: Config.apiUrl + this.state.image_path, };
        else if (Config.image_path !== null && Config.image_path !== "") thisPic = { uri: Config.apiUrl + Config.image_path };
        Config.log(5, "ProfileSettings: render: thisPic:", thisPic);

        // Need to use Dimensions for the ScrollView crappiness.
        const fullWidth = Dimensions.get('window').width; //full width

        return (
            // <KeyboardAvoidingView style={{ flex: 1, backgroundColor: Styles.colors.backgroundWhite, }} behavior="position">
            <View style={[Styles.common.mainContainer, styles.mainContainer]}>
                <Header
                    style={styles.headerText}
                    title={thisName}
                    left={{ icon: '\uf053', onPress: this.handleBackPress, }}
                />
                <ScrollView contentContainerStyle={{ flexGrow: 1, width: fullWidth, }}>
                    <View style={[Styles.common.mainBody, styles.mainBody]}>
                        <TouchableOpacity style={styles.profilePicWrapper} onPress={this.changeImage}>
                            <Image style={styles.profilePic} resizeMode='cover' source={thisPic} />
                            {/* <View style={styles.profilePicEditWrapper}>
                                <Text style={styles.profilePicEdit}>{'\uf044'}</Text>
                            </View> */}
                        </TouchableOpacity>
                        <View style={styles.twoColumnInputs}>
                            {this.renderStandardInput(Config.i18n("profileName"), Config.i18n("profileNamePlaceholder"), "store_name", false, 45)}
                            {/* {this.renderStandardInput(Config.i18n("profileOwner"), Config.i18n("profileOwnerPlaceholder"), "owner_name", false)} */}
                            {this.renderStandardInput(Config.i18n("profileAddress"), Config.i18n("profileAddressPlaceholder"), "postal_address", false, 250)}
                            {this.renderStandardInput(Config.i18n("profileDesc"), Config.i18n("profileDescPlaceholder"), "description", true, 200, true, 50)}
                            {this.renderStandardInput(Config.i18n("profilePhone"), Config.i18n("profilePhonePlaceholder"), "phone_num", true, 20)}
                            {this.renderStandardInput(Config.i18n("profileHomepage"), Config.i18n("profileHomepagePlaceholder"), "homepage", true, 255)}
                            {this.renderStandardInput(Config.i18n("profileOpenDays"), Config.i18n("profileOpenDaysPlaceholder"), "open_days", true, 20)}
                            {this.renderStandardInput(Config.i18n("profileOpenHours"), Config.i18n("profileOpenHoursPlaceholder"), "open_hours", true, 20)}
                            <TouchableOpacity
                                style={styles.buttonWrapper}
                                onPress={this.saveProfilePressed}>
                                <Text style={styles.buttonText}>{Config.i18n("buttonSaveProfile")}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
                {loadingIcon}
            </View>
            //</KeyboardAvoidingView>
        );
    }
}

const styles = StyleSheet.create({
    // mainContainer: { flex: 0, },  // Flex values screw up KeyboardAvoidingViews.
    // mainBody: { flex: 0, },  // Flex values screw up KeyboardAvoidingViews.
    profilePicWrapper: {
        marginTop: 20,
        marginBottom: 10,
        width: 250,
        height: 150,
        borderRadius: 5,
        borderWidth: 3, borderColor: Styles.colors.medBlue1,
        overflow: 'hidden',
        position: 'relative',
    },
    profilePic: {
        width: 250,
        height: 150,
        // borderRadius: 5,
        // borderWidth: 2, borderColor: Styles.colors.darkGrey,
    },
    profilePicEditWrapper: {
        position: 'absolute',
        justifyContent: 'center',
        alignItems: 'center',
        right: 0,
        bottom: 0,
        borderTopLeftRadius: 5,
        paddingTop: 8,
        paddingRight: 5,
        paddingBottom: 7,
        paddingLeft: 10,
        backgroundColor: Styles.colors.medBlue1,
    },
    profilePicEdit: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 18,
        color: Styles.colors.textWhite,
    },
    twoColumnInputs: {
        width: '100%',
        paddingHorizontal: 20,
    },
    inputRowWrapper: {
        flexDirection: 'row',
        width: '100%',
        // justifyContent: 'space-between',
        // borderWidth: 1, borderColor: 'blue',
    },
    inputLabelWrapper: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'flex-end',
        // borderWidth: 1, borderColor: 'red',
    },
    inputLabel: {
    },
    inputText: {
        width: 250,
        fontSize: 16,
    },
    buttonWrapper: {
        marginTop: 10,
        width: 200,
        height: 40,
        justifyContent: "center",
        alignItems: 'center',
        alignSelf: 'center',
        borderRadius: 5,
        backgroundColor: Styles.colors.buttonBackground,
        // borderWidth: 1, borderColor: "black",
    },
    buttonText: {
        fontFamily: Styles.fonts.mainFontBold,
        color: Styles.colors.buttonTextColor,
        fontSize: 14,
    }
})