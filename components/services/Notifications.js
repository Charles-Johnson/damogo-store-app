import { Component } from 'react';
import { Alert } from 'react-native';
import firebase from 'react-native-firebase';
import { ApiConn } from './ApiConn';
import Config from './common/Config';

/* global alert: false */

class Notification extends Component {
    constructor(props) {
        super(props);

        // FirebaseInstanceId.getInstance().getToken();
        firebase.messaging().hasPermission()
            .then(enabled => {
                if (enabled) {
                    const testChannel = new firebase.notifications.Android
                        .Channel('general-channel',
                            'General Channel', firebase.notifications.Android.Importance.Max)
                    // .setDescription('My apps test channel');

                    firebase.notifications().android.createChannel(testChannel);
                } else {
                    firebase.messaging().requestPermission()
                        .then(() => {
                            // User has authorised  
                            Alert.alert(
                                'You are',
                                'Good boyy', [{
                                    text: 'Cancel',
                                    onPress: () => console.log("canceled")
                                },
                                {
                                    text: 'yup',
                                    onPress: () => console.log("duh")
                                }
                                ], {
                                    cancelable: false
                                }
                            );
                        })
                        .catch(error => {
                            // User has rejected permissions  
                            Alert.alert(
                                'You are',
                                'bad bad ', [{
                                    text: 'Cancel',
                                    onPress: () => console.log("canceled")
                                },
                                {
                                    text: 'yup',
                                    onPress: () => console.log("duh")
                                }
                                ], {
                                    cancelable: false
                                }
                            );
                        });
                }
            });
        try {
            firebase.messaging().getToken()
                .then(newToken => {
                    this.onTokenChanged(newToken);
                    firebase.messaging().onTokenRefresh(t => this.onTokenChanged(t));
                });
        } catch (error) {
            // loggingService.debug("DeliveryAgent:constructor: FCM token request failed", error);
        }
    }

    componentDidMount() {
        // When app produces its own nofication that is shown in the status bar.
        this.notificationDisplayedListener =
            firebase.notifications().onNotificationDisplayed((inNotification) => {
                this.unpackNotification(inNotification);
            });

        // When app is already open.
        this.notificationListener = firebase.notifications().onNotification((inNotification) => {
            this.unpackNotification(inNotification);
        });

        // When app is running in background and then is opened via notification.
        this.notificationOpenedListener =
            firebase.notifications().onNotificationOpened((inNotification) => {
                const innerNotification = inNotification.notification;
                this.unpackNotification(innerNotification);
            });

        // When app is not running, but was opened by a notification.
        firebase.notifications().getInitialNotification()
            .then((inNotification) => {
                if (inNotification) {
                    const action = inNotification.action;
                    const innerNotification = inNotification.notification;
                    this.unpackNotification(innerNotification);
                }
            }).catch((error) => {
                alert(error.message);
            });
    }

    componentWillUnmount() {
        this.notificationDisplayedListener();
        this.notificationListener();
        this.notificationOpenedListener();
    }

    onTokenChanged(newToken) {
        apiService.sendToken(newToken).then((successCode) => {
            if (successCode.status === 200) {
            } else {
            }
        });
    }


    unpackNotification(inNotification) {
        if (typeof inNotification !== 'undefined' && inNotification !== null) {
            let objectKey = '';
            let imagePath = '';
            let rtsp = '';
            const objectWithData = inNotification._data;
            for (const key of Object.keys(objectWithData)) {
                if (key === 'image') {
                    imagePath = objectWithData[key];
                } else if (key === 'rtsp') {
                    rtsp = objectWithData[key];
                }
            }
            Alert.alert(
                '메시지를 보시겠습니까?',
                '계속하려면 클릭하십시오', [{
                    text: '취소',
                    onPress: () => cosole.log("DSA")
                },
                {
                    text: '확인',
                    onPress: () => {
                        Config.navigate('Login', {
                            imagePath,
                            rtsp
                        });
                    }
                }
                ], {
                    cancelable: false
                }

            );
        }
    }

    render() {
        return null;
    }
}

export default Notification;
