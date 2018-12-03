import { Component } from 'react';
import { Alert } from 'react-native';
import firebase from 'react-native-firebase';
// import { navigation } from 'react-navigation';
import loggingService from '../services/LoggingService';
import navigatorService from '../services/NavigatorService';

import {
    apiService
} from '../services/ApiService';

/* global alert: false */

class DeliveryAlert extends Component {
    constructor(props) {
        super(props);

        // FirebaseInstanceId.getInstance().getToken();
        firebase.messaging().hasPermission()
            .then(enabled => {
                loggingService.debug('DeliveryAgent:constructor: hasPermission:enabled:', enabled);
                if (enabled) {
                    // user has permissions

                    // If you want to manually add a notification into the status bar. 
                    //Build and create a channel.
                    const testChannel = new firebase.notifications.Android
                        .Channel('test-channel',
                            'Test Channel', firebase.notifications.Android.Importance.Max)
                        .setDescription('My apps test channel');

                    firebase.notifications().android.createChannel(testChannel);
                } else {
                    // user doesn't have permission
                    firebase.messaging().requestPermission()
                        .then(() => {
                            // User has authorised  
                            loggingService.debug('DeliveryAgent:constructor: requestPermission: ACCEPTED');
                        })
                        .catch(error => {
                            // User has rejected permissions  
                            loggingService.debug('DeliveryAgent:constructor: requestPermission: REJECTED', error);
                        });
                }
            });
        // Retrieve a device token
        try {
            firebase.messaging().getToken()
                .then(newToken => {
                    loggingService.debug("DeliveryAgent:constructor: Received token from messaging:", newToken);
                    this.onTokenChanged(newToken);
                    firebase.messaging().onTokenRefresh(t => this.onTokenChanged(t));
                });
        } catch (error) {
            loggingService.debug("DeliveryAgent:constructor: FCM token request failed", error);
        }
    }

    componentDidMount() {
        // When app produces its own nofication that is shown in the status bar.
        this.notificationDisplayedListener =
            firebase.notifications().onNotificationDisplayed((inNotification) => {
                // Process your notification as required
                // ANDROID: Remote notifications do not contain the channel 
                //ID. You will have to specify this manually if you'd like to re-display the notification.
                loggingService.debug('onNotificationDisplayed:', inNotification);
                this.unpackNotification(inNotification);
            });

        // When app is already open.
        this.notificationListener = firebase.notifications().onNotification((inNotification) => {
            // Process your notification as required
            loggingService.debug('onNotification:', inNotification);
            this.unpackNotification(inNotification);

            // Normally, if the app is already open and active,
            // notifications do not appear in the status bar.
            // However, if you want to add a notification, anyway, you have to do it manually.
            // this.showNotification(inNotification);
        });

        // When app is running in background and then is opened via notification.
        this.notificationOpenedListener =
            firebase.notifications().onNotificationOpened((inNotification) => {
                // Get the action triggered by the notification being opened
                loggingService.debug('onNotificationOpened:', inNotification);

                const innerNotification = inNotification.notification;
                this.unpackNotification(innerNotification);
            });

        // When app is not running, but was opened by a notification.
        firebase.notifications().getInitialNotification()
            .then((inNotification) => {
                // This will return null when the app is open
                loggingService.debug('getInitialNotification:', inNotification);
                if (inNotification) {
                    // App was opened by a notification
                    // Get the action triggered by the notification being opened
                    const action = inNotification.action;
                    // Get information about the notification that was opened
                    const innerNotification = inNotification.notification;

                    loggingService.debug('getInitialNotification: Opened with notification!',
                        action, innerNotification);
                    this.unpackNotification(innerNotification);
                }
            }).catch((error) => {
                loggingService.debug('getInitialNotification: Api call error', error);
                alert(error.message);
            });
    }

    componentWillUnmount() {
        // Clean up -- removing listeners.
        this.notificationDisplayedListener();
        this.notificationListener();
        this.notificationOpenedListener();
    }

    onTokenChanged(newToken) {
        apiService.sendToken(newToken).then((successCode) => {
            // console.log("DeliveryAlert:onTokenChanged:successCode: ", successCode, " apiService.SUCCESS", apiService.SUCCESS);
            if (successCode.status === 200) {
                loggingService.debug('DeliveryAgent:onTokenChanged: FCM Token sent to server.');
            } else {
                loggingService.debug('DeliveryAgent:onTokenChanged: Problem sending FCM token to server.');
            }
        });
    }


    // If you want to manually add a notification into the status bar.
    showNotification(inNotification) {
        loggingService.debug('showNotification:', inNotification);

        inNotification.android.setChannelId('test-channel');
        // Android Only. Should match the channel created previously.
        inNotification.android.setSmallIcon('ic_launcher'); // Android Only.
        // inNotification.ios.setBadge(2);  // IOS Only.

        firebase.notifications().displayNotification(inNotification);
    }

    unpackNotification(inNotification) {
        if (typeof inNotification !== 'undefined' && inNotification !== null) {
            // loggingService.debug('unpackNotification: Notification Received!');
            loggingService.debug('here is your notification message', inNotification);
            /* eslint no-underscore-dangle: 0 */
            let objectKey = '';
            let imagePath = '';
            let rtsp = '';
            const objectThatContainsData = inNotification._data;
            // const pathData = inNotification._path;
            /*NOTE TO SELF:  this is ONE way to iterate through the keys of an object. 
            There are other ways, but this is the way I've picked because it makes the most sense
            We're looping through so that I can check the key to see which value I need to assign
            to which variable.  In the future, the keys will most likely be changed, so you will only
            need to change the strings.  ALSO note that due to the nature of the method I picked, 
            the variable key could literally be anything else.
            */
            for (const key of Object.keys(objectThatContainsData)) {
                objectKey = objectThatContainsData[key];
                if (key === 'image') {
                    imagePath = objectKey;
                } else if (key === 'rtsp') {
                    rtsp = objectKey;
                }
            }
            loggingService.debug('here is your stuff', imagePath, rtsp);

            Alert.alert(
                '메시지를 보시겠습니까?',
                '계속하려면 클릭하십시오', [{
                    text: '취소',
                    onPress: () => loggingService.debug('canceled your trip')
                },
                {
                    text: '확인',
                    onPress: () => {
                        console.log('what is going on?', this.props.navigation);
                        navigatorService.navigate('TalkOrAlarm', {
                            imagePath,
                            rtsp
                        });
                    }
                }
                    // { 
                    //     loggingService.debug('checking navigation props', this.props.navigation);
                    //     const resetAction = NavigationActions.reset({
                    //     index: 0,
                    //     actions: [NavigationActions.navigate({ routeName: 'TalkOrAlarm' })]
                    // });
                    // this.props.navigation.dispatch(resetAction);
                    // }   
                    // }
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

export default DeliveryAlert;
