import React from 'react';
import {
    StyleSheet,
    Image,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Alert,
    Linking,
} from 'react-native'

import firebase from 'react-native-firebase';

import Config from './common/Config';
import Styles from './common/Styles';
import LoadingPopup from './common/LoadingPopup';
import DGButton from './common/DGButton';
import DGLanguageToggle from './common/DGLanguageToggle';

import ApiConn from './services/ApiConn';

import { StackActions, NavigationActions } from 'react-navigation';
import DGText from './common/DGText';


export default class StoreLogin extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            toggleRefresh: false,
            requestLoading: false,  // Loading spinner.
            email: "",
            pass: "",
            // email: "smilingkis@gmail.com",  // TODO: Remove. Hard-coded for testing.
            // pass: "qwe123",  // TODO: Remove. Hard-coded for testing.
        }
    }

    onLogin = async () => {
        Config.log(3, "Login: onLogin.");

        const trimmedEmail = this.state.email.trim();
        const trimmedPass = this.state.pass.trim();

        if (trimmedEmail === "" || trimmedPass === "") {
            Alert.alert(Config.i18n("alertBadLoginTitle"), Config.i18n("alertBadLoginText"));
            return;
        }

        this.setState({ requestLoading: true })

        try {
            var userCredential = await firebase.auth().signInWithEmailAndPassword(trimmedEmail, trimmedPass);  // Try to sign in with FB.
            Config.log(5, "Login: onLogin: userCredential:", userCredential);

            var idTokenResult = await userCredential.user.getIdTokenResult();  // Get idTokenResult so we can check claim. Otherwise, idToken is fine.
            Config.log(5, "Login: onLogin: claims:", idTokenResult.claims);

            // Use the API to get the sessionToken!
            var sessionReceived = await ApiConn.loginRequest(idTokenResult.token);
            Config.log(5, "Login: onLogin: sessionReceived:", sessionReceived);

            if (sessionReceived !== null && Config.exists("session_id", sessionReceived)) {  // Assume successful login.
                await Config.setToStorage('sessionToken', sessionReceived.session_id);  // Save the session_id to use later.
                // Config.setToStorage('alreadyLaunched', 'ok');  // Save that the app has already been launched and logged in. (This means it's the same as sessionToken having a value. Don't need it.)

                var profileData = await ApiConn.checkinAndGetStoreProfile();
                if (Config.exists('store_name', profileData) && profileData.store_name !== "") {
                    Config.log(5, "Login: onLogin: profileData.store_name:", profileData.store_name);

                    await Config.setToStorage(['storeName', 'notification_enable'], [profileData.store_name, profileData.notification_enable]);

                    Config.setNonAsyncKeys(profileData);  // Set the store data into Config.

                    this.setState({ requestLoading: false });  // Always close this box after doing our work.
                    const resetAction = StackActions.reset({  // Redirect to MainDrawer.
                        index: 0,
                        actions: [NavigationActions.navigate({ routeName: 'MainDrawer' })],
                    });
                    this.props.navigation.dispatch(resetAction);

                    return;
                }
                else {
                    this.setState({ requestLoading: false });  // Always close this box after doing our work.
                    throw new RuntimeException("Could not determine store name.");
                }
            }
            else {  // User exists, but the login already exists?
                this.setState({ requestLoading: false });  // Always close this box after doing our work.
                Alert.alert(Config.i18n("alertAlreadyRegisteredTitle"), Config.i18n("alertAlreadyRegisteredText", [sessionReceived.message]));
            }
        }
        catch (err) {
            Config.log(1, "Login: onLogin: CATCH: err:", err);

            this.setState({ requestLoading: false });  // Always close this box after doing our work.

            if (Config.exists('message', err) && (err.message.indexOf('email') !== -1 || err.message.indexOf('user') !== -1)) {
                Alert.alert(Config.i18n("alertBadLoginTitle"), Config.i18n("alertBadLoginText"));
            }
            else {
                Alert.alert(Config.i18n("alertLoginErrorTitle"), Config.i18n("alertLoginErrorText"));
            }
        }

        // this.setState({ requestLoading: false });  // Always close this box after doing our work.
    }
    showPrivacy(inLink) {
        // const resetAction = StackActions.reset({  // Redirect to MainDrawer.
        //     index: 0,
        //     actions: [NavigationActions.navigate({ routeName: 'MainDrawer' })],
        // });
        // this.props.navigation.dispatch(resetAction);

        // const resetAction = StackActions.push({
        //     routeName: 'PrivacyPolicy',
        //     params: {
        //         name: Config.i18n("privacyPolicy")
        //     }
        // });
        // this.props.navigation.dispatch(resetAction);

        Linking.openURL(inLink)
            .catch((error) => Alert.alert(Config.i18n("alertBadLinkingTitle"), Config.i18n("alertBadLinkingText", inLink)));
    }
    render() {
        if (this.state.requestLoading) {
            return (<LoadingPopup />);
        }
        else {
            return (
                <View style={[Styles.common.mainContainer, styles.mainContainer]}>
                    <DGLanguageToggle
                        textStyle={{ color: Styles.colors.textBlue, borderColor: Styles.colors.textBlue, }}
                        onToggle={() => { this.setState({ toggleRefresh: !this.state.toggleRefresh, }); }}
                    />
                    <View style={styles.logoBannerWrapper}>
                        <Image
                            style={styles.logoImg}
                            resizeMode='contain'
                            source={Config.images.damogoLogo} />
                        <Text style={styles.logoText}>{Config.i18n("logoTagLine")}</Text>
                    </View>
                    <View style={styles.loginSection}>
                        <View style={[Styles.common.textInputWrapper, { backgroundColor: Styles.colors.backgroundWhite, }]}>
                            <TextInput
                                style={[Styles.common.textInput, styles.inputEmail]}
                                // label="Portion Name"
                                placeholder={Config.i18n("placeholderId")}
                                placeholderTextColor={Styles.colors.textInputPlaceholder}
                                underlineColorAndroid="transparent"
                                maxLength={50}
                                // onChangeText={(value) => { if (this.validString(value)) this.name = value; }}
                                onChangeText={(inStr) => { this.setState({ email: inStr.replace(/\s/g, '') }); }}
                                // onEndEditing={(evt) => this.email = evt.nativeEvent.text}
                                // onBlur={(e) => console.log("BLUR!", arguments, e.nativeEvent.text)}  // Doesn't get text from event!
                                value={this.state.email}
                                autoCapitalize='none'
                            />
                        </View>
                        <View style={[Styles.common.textInputWrapper, { backgroundColor: Styles.colors.backgroundWhite, }]}>
                            <TextInput
                                style={[Styles.common.textInput, styles.inputPass]}
                                // label="Portion Name"
                                placeholder={Config.i18n("placeholderPassword")}
                                placeholderTextColor={Styles.colors.textInputPlaceholder}
                                underlineColorAndroid="transparent"
                                maxLength={36}
                                secureTextEntry={true}  // Obscures the letters (*'s).
                                textContentType="password"  // Allows autoentry of password from iOS keychain.
                                // onChangeText={(value) => { if (this.validString(value)) this.name = value; }}
                                onChangeText={(inStr) => { this.setState({ pass: inStr.trim() }); }}
                                // onEndEditing={(evt) => this.pass = evt.nativeEvent.text}
                                // onBlur={(e) => console.log("BLUR!", arguments, e.nativeEvent.text)}  // Doesn't get text from event!
                                value={this.state.pass}
                                autoCapitalize='none'
                            />
                        </View>
                        <DGButton
                            style={styles.loginButton}
                            text={Config.i18n("buttonSignin")}
                            onPress={() => {
                                this.onLogin()
                                    .catch((err) => { Config.log(1, "Login: loginButton: CATCH: err:", err); })
                            }}
                        />
                        <DGText style={styles.privacyText}>{Config.i18n("loginPrivacyText")}</DGText>

                        <View style={styles.privacyWrapper}>
                            <DGText style={styles.privacyText}>
                                {Config.i18n("loginPrivacyText1")}
                            </DGText>
                            <TouchableOpacity onPress={() => { this.showPrivacy(Config.i18n("PrivacyPolicyLink")) }}>
                                <DGText style={styles.privacyLink}>
                                    {Config.i18n("loginPrivacyText2")}
                                </DGText>
                            </TouchableOpacity>
                            <DGText style={styles.privacyText}>
                                {Config.i18n("loginPrivacyText3")}
                            </DGText>
                        </View>
                    </View>
                </View>
            )
        }
    }
}

const styles = StyleSheet.create({
    mainContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Styles.colors.backgroundWhite,
    },
    logoBannerWrapper: {
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 25,
    },
    logoImg: {
        height: 60,
        width: 200,
    },
    loginSection: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    inputEmail: {
        width: 250,
    },
    inputPass: {
        width: 250,
    },
    privacyLink: {
        color: Styles.colors.medBlue1,
        fontSize: 14,
        // marginHorizontal: 50,
        textAlign: 'center',
    },
    privacyWrapper: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        flexWrap: 'wrap',
        // width: 300
    },


    // logoText: {
    //     fontFamily: Styles.fonts.mainFontRegular,
    //     color: Styles.colors.darkGrey,
    //     fontSize: 16,
    // },
    // loginSection: {

    // },
    // textInputs: {
    //     backgroundColor: "white",
    //     width: 250,
    // },
    // marginForInput: {
    //     marginTop: 50
    // },
    loginButton: {
        marginTop: 20,
        width: 200,
        height: 40,
        justifyContent: "center",
        alignItems: 'center',
        borderRadius: 5,
        backgroundColor: Styles.colors.buttonBackground,
        // borderWidth: 1, borderColor: "black",
    },
    loginButtonText: {
        fontFamily: Styles.fonts.mainFontBold,
        color: Styles.colors.buttonTextColor,
        fontSize: 16,
    },
    privacyText: {
        fontSize: 14,
        // marginHorizontal: 50,
        textAlign: 'center',
    }
});