import React from 'react';
import {
    View,
    ScrollView,
    // Text,
    // TextInput,
    TouchableOpacity,
    Switch,
    // TimePickerAndroid,
    Dimensions,
    Alert,
    StyleSheet,
    Platform,
} from 'react-native'

import firebase from 'react-native-firebase';
import DateTimePicker from 'react-native-modal-datetime-picker';

import Header from './common/Header';
import Config from './common/Config';
import Styles from './common/Styles';
import DGText from './common/DGText';
import DGTextInput from './common/DGTextInput';
import LoadingPopup from './common/LoadingPopup';

import ApiConn from './services/ApiConn';


export default class SettingScreen extends React.Component {
    static navigationOptions = { header: null, }

    state = {
        enableNotifications: (Config.notification_enable === "1"),
        muteNotifications: false,
        pickupStartTimePicker: false,
        pickupEndTimePicker: false,
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
        refreshing: false,
        toggleRefresh: false,
    }

    toggleLanguage() {
        this.setState({ refreshing: true, });

        Config.toggleLanguage()
            .then(() => {
                this.setState({ refreshing: false, });
                // Config.mainNavigation.reset([NavigationActions.navigate({ routeName: "SplashScreen" })], 0);

                ApiConn.changeLanguage()
                    .catch((error) => {
                        // this.setState({ refreshing: false, });
                        Config.log(1, "Settings: toggleLanguage: changeLanguage: ERROR:", error);
                    });  // Not gonna wait for this one
            })
            .catch((error) => {
                this.setState({ refreshing: false, });
                this.log(1, "SettingScreen: toggleLanguage: setToStorage: error:", error);
            });
    }

    // async timePressed(inTime) {
    //     Config.log(3, "SettingScreen: timePressed.");

    //     this.changesMade = true;
    //     try {
    //         if (Config[inTime] !== "") {
    //             const timeArr = Config[inTime].split(":");
    //             var { action, hour, minute } = await TimePickerAndroid.open({
    //                 hour: parseInt(timeArr[0]),
    //                 minute: parseInt(timeArr[1]),
    //                 is24Hour: false, // Will display '2 PM'
    //             });
    //         }
    //         else {
    //             var { action, hour, minute } = await TimePickerAndroid.open({
    //                 is24Hour: false, // Will display '2 PM'
    //             });
    //         }

    //         Config.log(5, "SettingScreen: timePressed: open: hour:", hour, "minute:", minute, "action:", action);
    //         if (action !== TimePickerAndroid.dismissedAction) {
    //             Config[inTime] = ((hour < 10) ? "0" + hour : hour) + ":" + ((minute < 10) ? "0" + minute : minute);  // Format as two digit hour and minutes.
    //             this.setState({ refreshToggle: !this.state.refreshToggle, });  // Force refresh to show new time.
    //         }
    //     } catch ({ code, message }) {
    //         Config.log(1, "SettingScreen: datePressed: Cannot open time picker:", message);
    //     }
    // }

    changeNotification(enabled) {
        // For this one, seems better UX if the UI is updated before the backend.
        this.setState({ enableNotifications: enabled, });  // Update the UI

        // Update the backend.
        let newVal = 1;
        if (!enabled) { newVal = 0; }
        Config.setToStorage("notification_enable", "" + newVal)
            .then(() => {
                ApiConn.changeNotification(newVal)
                    .catch((error) => {
                        // this.setState({ refreshing: false, });
                        Config.log(1, "SettingScreen: changeNotification: changeNotification: ERROR:", error);
                    });  // Not gonna wait for this one.
            })
            .catch((error) => {
                // this.setState({ refreshing: false, });
                Config.log(1, "SettingScreen: changeNotification: setToStorage: error:", error);
            });
    }

    changePasswordPressed = () => {
        Config.log(3, "SettingScreen: changePasswordPressed.");

        if (this.state.oldPassword.length < 8
            || this.state.newPassword.length < 8
            || this.state.confirmPassword.length < 8
        ) {
            Alert.alert(Config.i18n("signupCheckPasswordTitle"), Config.i18n("signupPasswordLength"));
        }
        else if (this.state.newPassword !== this.state.confirmPassword) {
            Alert.alert(Config.i18n("signupCheckPasswordTitle"), Config.i18n("signupPasswordMismatch"));
        }
        else {
            this.changePassword(this.state.oldPassword, this.state.newPassword);
        }
    }

    // Per reac-native-firebase docs for updatePassword:
    // Important: this is a security sensitive operation that requires the user to have recently signed in.
    // If this requirement isn't met, ask the user to authenticate again and then call User#reauthenticateWithCredential.
    reauthenticate = (currentPassword) => {
        var user = firebase.auth().currentUser;
        var cred = firebase.auth.EmailAuthProvider.credential(user.email, currentPassword);
        return user.reauthenticateWithCredential(cred);
    }

    changePassword = (currentPassword, newPassword) => {
        Config.log(3, "SettingScreen: changePassword.");

        this.reauthenticate(currentPassword)
            .then(() => {
                Config.log(5, "SettingScreen: changePassword: reauthenticate: then.");

                var user = firebase.auth().currentUser;
                user.updatePassword(newPassword)
                    .then(() => {
                        Config.log(5, "SettingScreen: changePassword: reauthenticate: updatePassword: SUCCESS.");
                        console.log("Password updated!");
                    })
                    .catch((error) => {
                        // if (error.code)
                        Config.log(1, "SettingScreen: changePassword: reauthenticate: updatePassword: CATCH: error:", error);
                        Alert.alert("Password Error", "There was a problem changing your password. Please check your new password and try again.");
                    });
            })
            .catch((error) => {
                Config.log(1, "SettingScreen: changePassword: reauthenticate: CATCH: error:", error);
                Alert.alert("Password Error", "There was a problem with your old password. Please re-enter it and try again.");
            });
    }

    render() {
        Config.log(3, "SettingScreen: render.");

        const thisName = this.props.navigation.state.params.name;

        // Need to use Dimensions for the ScrollView crappiness.
        const fullWidth = Dimensions.get('window').width; //full width

        let refreshSpinner = null;
        if (this.state.refreshing) { refreshSpinner = (<LoadingPopup />); }

        let scaleUpSwitch = null;
        if (Platform.OS === 'android') {
            scaleUpSwitch = { transform: [{ scaleX: 1.25 }, { scaleY: 1.25 }], };
        }

        return (
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText} title={thisName} left="back" />
                <ScrollView contentContainerStyle={{ flexGrow: 1, width: fullWidth, }}>
                    <View style={styles.body}>
                        <View style={styles.languageWrapper}>
                            <DGText style={styles.sectionText}>{Config.i18n("settingsLanguageTitle")}</DGText>
                            <View style={styles.languageToggleWrapper}>
                                <DGText style={styles.settingsText}>{Config.i18n("settingsLanguageText")}</DGText>
                                <TouchableOpacity onPress={() => this.toggleLanguage()}>
                                    <DGText style={styles.languageToggle}>{(Config.lang === "en") ? Config.i18n("name_ko") : Config.i18n("name_en")}</DGText>
                                </TouchableOpacity>
                            </View>
                        </View>
                        <View style={styles.notificationWrapper}>
                            <DGText style={styles.sectionText}>{Config.i18n("settingsNotificationsTitle")}</DGText>
                            <View style={styles.settingsRowWrapper}>
                                <View style={styles.settingsTextWrapper}>
                                    <DGText style={styles.settingsText}>{Config.i18n("settingsNotificationsEnable")}</DGText>
                                </View>
                                <View style={styles.settingsSwitchWrapper}>
                                    <Switch
                                        onValueChange={(val) => { this.changeNotification(val); }}
                                        // thumbColor={Styles.colors.buttonBackground}
                                        trackColor={{ false: Styles.colors.disabledGrey, true: 'limegreen', }}
                                        ios_backgroundColor={Styles.colors.disabledGrey}
                                        style={scaleUpSwitch}
                                        value={this.state.enableNotifications}
                                    />
                                </View>
                            </View>
                            {/* <View style={styles.settingsRowWrapper}>
                                <View style={styles.settingsTextWrapper}>
                                    <DGText style={styles.settingsText}>{Config.i18n("settingsNotificationsMute")}</DGText>
                                </View>
                                <View style={styles.settingsSwitchWrapper}>
                                    <Switch
                                        onValueChange={(val) => { this.setState({ muteNotifications: val }); }}
                                        thumbColor={Styles.colors.buttonBackground}
                                        trackColor={{ false: Styles.colors.disabledGrey, true: 'limegreen', }}
                                        ios_backgroundColor={Styles.colors.disabledGrey}
                                        style={scaleUpSwitch}
                                        value={this.state.muteNotifications}
                                    />
                                </View>
                            </View> */}
                        </View>
                        <View style={styles.timeWrapper}>
                            <View style={styles.inputTimeTitleWrapper}>
                                <DGText style={styles.sectionText}>{Config.i18n("settingsDefaultPickupTitle")}</DGText>
                            </View>
                            <View style={styles.inputTimeWrapper}>
                                <TouchableOpacity style={Styles.common.textInputWrapper} onPress={() => { this.setState({ pickupStartTimePicker: true, }) }}>
                                    <DGText style={[Styles.common.textInput, styles.inputTime]}>{(Config.pickupStartTime !== "") ? Config.i18nTime(Config.pickupStartTime) : " "}</DGText>
                                </TouchableOpacity>
                                <DateTimePicker
                                    isVisible={this.state.pickupStartTimePicker}
                                    onConfirm={(newDate) => {
                                        const hour = newDate.getHours();
                                        const minute = newDate.getMinutes();
                                        Config.pickupStartTime = ((hour < 10) ? "0" + hour : hour) + ":" + ((minute < 10) ? "0" + minute : minute);  // Format as two digit hour and minutes.
                                        let storeProfileObj = {
                                            store_name: Config.storeName,
                                            owner_name: Config.owner_name,
                                            description: Config.description,
                                            postal_address: Config.postal_address,
                                            phone_num: Config.phone_num,
                                            homepage: Config.homepage,
                                            open_hours: Config.open_hours,
                                            open_days: Config.open_days,
                                            image_path: Config.image_path,
                                            pickup_start_time : Config.pickupStartTime,
                                            pickup_end_time : Config.pickupEndTime
                                        }
                                        ApiConn.updateStoreProfile(storeProfileObj);
                                        this.setState({ pickupStartTimePicker: false, });
                                    }}
                                    onCancel={() => { this.setState({ pickupStartTimePicker: false, }); }}
                                    mode={'time'}
                                    is24Hour={false}
                                    date={Config.getDateWithTime(Config.pickupStartTime)}
                                />
                                <DGText style={styles.inputTimeDivider}> - </DGText>
                                <TouchableOpacity style={Styles.common.textInputWrapper} onPress={() => { this.setState({ pickupEndTimePicker: true, }) }}>
                                    <DGText style={[Styles.common.textInput, styles.inputTime]}>{(Config.pickupEndTime !== "") ? Config.i18nTime(Config.pickupEndTime) : " "}</DGText>
                                </TouchableOpacity>
                                <DateTimePicker
                                    isVisible={this.state.pickupEndTimePicker}
                                    onConfirm={(newDate) => {
                                        const hour = newDate.getHours();
                                        const minute = newDate.getMinutes();
                                        Config.pickupEndTime = ((hour < 10) ? "0" + hour : hour) + ":" + ((minute < 10) ? "0" + minute : minute);  // Format as two digit hour and minutes.
                                        let storeProfileObj = {
                                            store_name: Config.storeName,
                                            owner_name: Config.owner_name,
                                            description: Config.description,
                                            postal_address: Config.postal_address,
                                            phone_num: Config.phone_num,
                                            homepage: Config.homepage,
                                            open_hours: Config.open_hours,
                                            open_days: Config.open_days,
                                            image_path: Config.image_path,
                                            pickup_start_time : Config.pickupStartTime,
                                            pickup_end_time : Config.pickupEndTime
                                        }
                                        ApiConn.updateStoreProfile(storeProfileObj);
                                        this.setState({ pickupEndTimePicker: false, });
                                    }}
                                    onCancel={() => { this.setState({ pickupEndTimePicker: false, }); }}
                                    mode={'time'}
                                    is24Hour={false}
                                    date={Config.getDateWithTime(Config.pickupEndTime)}
                                />
                            </View>
                        </View>
                        <View style={styles.passwordWrapper}>
                            <DGText style={styles.sectionText}>{Config.i18n("settingsChangePasswordTitle")}</DGText>
                            <DGText style={styles.settingsText}>{Config.i18n("settingsChangePasswordText")}</DGText>
                            <DGTextInput
                                placeholder={Config.i18n("settingsChangePasswordOld")}
                                placeholderTextColor={Styles.colors.textInputPlaceholder}
                                maxLength={36}
                                secureTextEntry={true}  // Obscures the letters (*'s).
                                textContentType="password"  // Allows autoentry of password from iOS keychain.
                                onChangeText={(inStr) => { this.setState({ oldPassword: inStr }); }}
                                value={this.state.oldPassword}
                                autoCapitalize='none'
                            />
                            <DGTextInput
                                placeholder={Config.i18n("settingsChangePasswordNew")}
                                placeholderTextColor={Styles.colors.textInputPlaceholder}
                                maxLength={36}
                                secureTextEntry={true}  // Obscures the letters (*'s).
                                textContentType="password"  // Allows autoentry of password from iOS keychain.
                                onChangeText={(inStr) => { this.setState({ newPassword: inStr }); }}
                                value={this.state.newPassword}
                                autoCapitalize='none'
                            />
                            <DGTextInput
                                placeholder={Config.i18n("settingsChangePasswordConfirm")}
                                placeholderTextColor={Styles.colors.textInputPlaceholder}
                                maxLength={36}
                                secureTextEntry={true}  // Obscures the letters (*'s).
                                textContentType="password"  // Allows autoentry of password from iOS keychain.
                                onChangeText={(inStr) => { this.setState({ confirmPassword: inStr }); }}
                                value={this.state.confirmPassword}
                                autoCapitalize='none'
                            />
                            <TouchableOpacity
                                style={styles.buttonWrapper}
                                onPress={this.changePasswordPressed}>
                                <DGText style={styles.buttonText}>{Config.i18n("settingsChangePasswordButton")}</DGText>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
                {refreshSpinner}
            </View >
        )
    }
}

const styles = StyleSheet.create({
    body: {
        flex: 1,
        width: '100%',
        padding: 20,
        backgroundColor: Styles.colors.lightGrey,
        // backgroundColor: 'pink',
    },
    languageToggleWrapper: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    notificationWrapper: {
        marginTop: 20,
    },
    sectionText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 14,
        // backgroundColor: 'pink',
    },
    settingsRowWrapper: {
        flexDirection: 'row',
        // marginHorizontal: 20,
        // marginTop: 10,
    },
    settingsTextWrapper: {
        flex: 1,
        justifyContent: 'center',
        // backgroundColor: 'yellow',
    },
    settingsText: {
        fontSize: 14,
    },
    settingsSwitchWrapper: {
        width: 60,
        alignItems: 'flex-end',
        // borderWidth: 1, borderColor: 'red',
        // backgroundColor: 'lime',
    },
    timeWrapper: {
        marginTop: 10,
    },
    inputTimeTitleWrapper: {
        marginTop: 10,
        justifyContent: 'center',
        alignItems: 'center',
        // borderWidth: 1, borderColor: 'red',
    },
    inputTimeTitle: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 18,
    },
    inputTimeWrapper: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    inputTimeDivider: {
        fontFamily: Styles.fonts.mainFontBoldItalic,
    },
    inputTime: {
        width: 100,
        textAlign: 'center',
        // backgroundColor: Styles.colors.backgroundWhite,
    },
    passwordWrapper: {
        marginTop: 20,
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
});