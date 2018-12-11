import React from 'react';
import {
    StyleSheet,
    Image,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Alert,
} from 'react-native'

import firebase from 'react-native-firebase';

import Config from './common/Config';
import Styles from './common/Styles';
import LoadingPopup from './common/LoadingPopup';

import ApiConn from './services/ApiConn';

import { StackActions, NavigationActions } from 'react-navigation';


export default class StoreLogin extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            requestLoading: false,  // Loading spinner.
            // email: "",
            // pass: "",
            email: "smilingkis@gmail.com",  // TODO: Remove. Hard-coded for testing.
            pass: "qwe123",  // TODO: Remove. Hard-coded for testing.
        }
    }

    onLogin = async () => {
        Config.log(3, "Login: onLogin.");
        this.setState({ requestLoading: true })

        try {
            var userCredential = await firebase.auth().signInWithEmailAndPassword(this.state.email, this.state.pass);  // Try to sign in with FB.
            Config.log(5, "Login: onLogin: userCredential:", userCredential);

            var idTokenResult = await userCredential.user.getIdTokenResult();  // Get idTokenResult so we can check claim. Otherwise, idToken is fine.
            Config.log(5, "Login: onLogin: claims:", idTokenResult.claims);

            // Use the API to get the sessionToken! The second parameter, device_token, is optional and is not used for current versions.
            var sessionReceived = await ApiConn.loginRequest(idTokenResult.token, "");
            Config.log(5, "Login: onLogin: sessionReceived:", sessionReceived);

            if (sessionReceived !== null && Config.exists("session_id", sessionReceived)) {  // Assume successful login.
                await Config.setToStorage('sessionToken', sessionReceived.session_id);  // Save the session_id to use later.
                // Config.setToStorage('alreadyLaunched', 'ok');  // Save that the app has already been launched and logged in. (This means it's the same as sessionToken having a value. Don't need it.)

                var profileData = await ApiConn.getStoreProfile();
                if (Config.exists('store_name', profileData) && profileData.store_name !== "") {
                    Config.log(5, "Login: onLogin: profileData.store_name:", profileData.store_name);

                    await Config.setToStorage('storeName', profileData.store_name);

                    Config.setNonAsyncKeys(profileData);  // Set the store data into Config.

                    const resetAction = StackActions.reset({  // Redirect to MainDrawer.
                        index: 0,
                        actions: [NavigationActions.navigate({ routeName: 'MainDrawer' })],
                    });
                    this.props.navigation.dispatch(resetAction);

                    return;
                }
                else {
                    throw new RuntimeException("Could not determine store name.");
                }
            }
            else {  // User exists, but the login already exists?
                Alert.alert(
                    'Seems like you were registered!',
                    `Please request DamoGO team for approving your account. \n For Debug: ${sessionReceived.message}`,
                    [
                        // { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
                        { text: 'OK', onPress: () => console.log('OK Pressed') },
                    ],
                    { cancelable: false }  // Allow closing by clicking outside the box.
                );
            }
        }
        catch (err) {
            Config.log(1, "Login: onLogin: CATCH: err:", err);

            if (Config.exists('message', err) && (err.message.indexOf('email') !== -1 || err.message.indexOf('user') !== -1)) { this.badLogin(); }
            else { this.badConnection(); }
        }

        this.setState({ requestLoading: false });  // Always close this box after doing our work.
    }

    badConnection() {
        Alert.alert(
            'Problem logging in!',
            'Check your internet connection and please try again.',
            [
                // { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
                { text: 'OK', onPress: () => console.log('OK Pressed') },
            ],
            { cancelable: false }  // Allow closing by clicking outside the box.
        );
    }

    badLogin() {
        Alert.alert(
            'Wrong password or account name!',
            'Please try again or contact customer support',
            [
                // { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
                { text: 'OK', onPress: () => console.log('OK Pressed') },
            ],
            { cancelable: false }  // Allow closing by clicking outside the box.
        );
    }


    render() {
        if (this.state.requestLoading) {
            return (<LoadingPopup />);
        }
        else {
            return (
                <View style={[Styles.common.mainContainer, styles.mainContainer]}>
                    <View style={styles.logoBannerWrapper}>
                        <Image
                            style={styles.logoImg}
                            resizeMode='contain'
                            source={Config.images.damogoLogo} />
                        <Text style={styles.logoText}>
                            Save on food. Stop waste.
                        </Text>
                    </View>
                    <View style={styles.loginSection}>
                        <View style={[Styles.common.textInputWrapper, { backgroundColor: Styles.colors.backgroundWhite, }]}>
                            <TextInput
                                style={[Styles.common.textInput, styles.inputEmail]}
                                // label="Portion Name"
                                placeholder="Email"
                                placeholderTextColor={Styles.colors.textInputPlaceholder}
                                underlineColorAndroid="transparent"
                                maxLength={50}
                                // onChangeText={(value) => { if (this.validString(value)) this.name = value; }}
                                onChangeText={(inStr) => { this.setState({ email: inStr }); }}
                                // onEndEditing={(evt) => this.email = evt.nativeEvent.text}
                                // onBlur={(e) => console.log("BLUR!", arguments, e.nativeEvent.text)}  // Doesn't get text from event!
                                value={this.state.email}
                            />
                        </View>
                        <View style={[Styles.common.textInputWrapper, { backgroundColor: Styles.colors.backgroundWhite, }]}>
                            <TextInput
                                style={[Styles.common.textInput, styles.inputPass]}
                                // label="Portion Name"
                                placeholder="Password"
                                placeholderTextColor={Styles.colors.textInputPlaceholder}
                                underlineColorAndroid="transparent"
                                maxLength={36}
                                secureTextEntry={true}  // Obscures the letters (*'s).
                                textContentType="password"  // Allows autoentry of password from iOS keychain.
                                // onChangeText={(value) => { if (this.validString(value)) this.name = value; }}
                                onChangeText={(inStr) => { this.setState({ pass: inStr }); }}
                                // onEndEditing={(evt) => this.pass = evt.nativeEvent.text}
                                // onBlur={(e) => console.log("BLUR!", arguments, e.nativeEvent.text)}  // Doesn't get text from event!
                                value={this.state.pass}
                            />
                        </View>
                        <TouchableOpacity
                            style={styles.loginButton}
                            onPress={() => {
                                this.onLogin()
                                    .catch((err) => { Config.log(1, "Login: loginButton: CATCH: err:", err); })
                            }}>
                            <Text style={styles.loginButtonText}>Sign in</Text>
                        </TouchableOpacity>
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
        fontSize: 24,
    }
});