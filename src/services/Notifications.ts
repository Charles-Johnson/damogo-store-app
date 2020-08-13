import {Alert, Platform} from 'react-native'

import firebase from 'react-native-firebase'

import Config from '../config/Config'

import ApiConn from './ApiConn'
import {toNumber} from '../utils/numberUtils'
import {isPilot} from '../utils/isPilot'
import {Notification} from 'react-native-firebase/notifications'
import {MainStackParamList, HomeTabNavStackParamList} from 'src/navigation'
import {StoreProfile} from 'src/damogo-models/StoreProfile'
import {StackNavigationProp} from '@react-navigation/stack'
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'
import {CompositeNavigationProp} from '@react-navigation/native'

export type NotificationsNavigation = CompositeNavigationProp<
  StackNavigationProp<MainStackParamList>,
  BottomTabNavigationProp<HomeTabNavStackParamList>
>
class Notifications {
  notificationDisplayedListener: () => void = () => {}
  notificationListener: () => void = () => {}
  notificationOpenedListener: () => void = () => {}
  async getDeviceToken() {
    Config.log(3, 'Notifications: getDeviceToken.')

    let newToken = null
    let enabled = false

    try {
      // Check for permissions.
      enabled = await firebase.messaging().hasPermission()
      Config.log(
        5,
        'Notifications: getDeviceToken hasPermission: enabled:',
        enabled
      )
    } catch (error) {
      Config.log(5, 'Notifications: getDeviceToken hasPermission: ERROR', error)
    }

    if (!enabled) {
      // If persmissions is still not accepted, ask for it.
      try {
        await firebase.messaging().requestPermission()
        Config.log(
          5,
          'Notifications: getDeviceToken requestPermission: ACCEPTED'
        )
      } catch (error) {
        // User has rejected permissions
        Config.log(
          1,
          'Notifications: getDeviceToken requestPermission: REJECTED',
          error
        )
      }
    }

    // Channel will be used by scheduled notifications. And maybe act as a default channel.
    if (Platform.OS === 'android') {
      const damogoChannel = new firebase.notifications.Android.Channel(
        'damogopartner-general',
        'Damogo Partner',
        firebase.notifications.Android.Importance.Max
      )
        .setDescription('Damogo partner general notifications.')
        .enableLights(true)
        .setLightColor('#0000FF') // Doesn't seem to work -- set on the Notification, instead.
        .enableVibration(true)
        .setVibrationPattern([0, 500, 1500]) // Doesn't seem to work -- set on the Notification, instead.
        .setSound('default')
        .setLockScreenVisibility(
          firebase.notifications.Android.Visibility.Public
        )
      Config.log(5, 'Notifications: getDeviceToken: Creating channel.')
      firebase.notifications().android.createChannel(damogoChannel)
    }

    // Retrieve a device token
    if (enabled) {
      try {
        newToken = await firebase.messaging().getToken()
        Config.log(
          5,
          'Notifications: getDeviceToken: Received token from messaging:',
          newToken
        )
        this.onTokenChanged(newToken)
        firebase
          .messaging()
          .onTokenRefresh(changedToken => this.onTokenChanged(changedToken))
      } catch (error) {
        Config.log(
          1,
          'Notifications: getDeviceToken: FCM token request failed',
          error
        )
      }
    }

    return newToken
  }

  startListeners(navigation: NotificationsNavigation) {
    Config.log(3, 'Notifications: getDeviceToken.')

    // When app produces its own nofication that is shown in the status bar.
    this.notificationDisplayedListener = firebase
      .notifications()
      .onNotificationDisplayed(inNotification => {
        // Process your notification as required
        // ANDROID: Remote notifications do not contain the channel
        //ID. You will have to specify this manually if you'd like to re-display the notification.
        Config.log(
          5,
          'Notifications: componentDidMount: onNotificationDisplayed:',
          inNotification
        )
        this.unpackNotification(inNotification, navigation)
      })

    // When app is already open.
    this.notificationListener = firebase
      .notifications()
      .onNotification(inNotification => {
        // Process your notification as required
        Config.log(
          5,
          'Notifications: componentDidMount: onNotification:',
          inNotification
        )

        inNotification.setSound('default') // Force to play sound or vibrate.

        this.unpackNotification(inNotification, navigation)

        // Normally, if the app is already open and active,
        // notifications do not appear in the status bar.
        // However, if you want to add a notification, anyway, you have to do it manually.
        // this.showNotification(inNotification);
      })

    // When app is running in background and then is opened via notification.
    this.notificationOpenedListener = firebase
      .notifications()
      .onNotificationOpened(inNotification => {
        // Get the action triggered by the notification being opened
        Config.log(
          5,
          'Notifications: componentDidMount: onNotificationOpened:',
          inNotification
        )

        const innerNotification = inNotification.notification
        this.unpackNotification(innerNotification, navigation)
      })

    // When app is not running, but was opened by a notification.
    firebase
      .notifications()
      .getInitialNotification()
      .then(inNotification => {
        // This will return null when the app is open
        Config.log(
          5,
          'Notifications: componentDidMount: getInitialNotification:',
          inNotification
        )
        if (inNotification) {
          // App was opened by a notification
          // Get the action triggered by the notification being opened
          const action = inNotification.action
          // Get information about the notification that was opened
          const innerNotification = inNotification.notification

          Config.log(
            5,
            'Notifications: componentDidMount: getInitialNotification: Opened with notification!',
            action,
            innerNotification
          )
          this.unpackNotification(innerNotification, navigation)
        }
      })
      .catch(error => {
        Config.log(
          5,
          'Notifications: componentDidMount: getInitialNotification: Api call error',
          error
        )
        alert(error.message)
      })
  }

  stopListeners() {
    Config.log(3, 'Notifications: getDeviceToken.')

    // Clean up -- removing listeners.
    this.notificationDisplayedListener()
    this.notificationListener()
    this.notificationOpenedListener()
  }

  onTokenChanged(newToken: string) {
    Config.deviceToken = newToken
    // apiConn.sendToken(newToken)
    //     .then((successCode) => {
    //         // console.log("Notifications:onTokenChanged:successCode: ", successCode, " apiConn.SUCCESS", apiConn.SUCCESS);
    //         if (successCode.status === 200) {
    //             Config.log(5, 'Notifications: onTokenChanged: FCM Token sent to server.');
    //         } else {
    //             Config.log(5, 'Notifications: onTokenChanged: Problem sending FCM token to server:', successCode);
    //         }
    //     })
    //     .catch((err) => {
    //         Config.log(5, 'Notifications: onTokenChanged: Problem connecting to server:', err);
    //         alert('Problem connecting to server. Please try again, later.');
    //     });
  }

  // If you want to manually add a notification into the status bar.
  showNotification(inNotification: Notification) {
    Config.log(3, 'Notifications: showNotification:', inNotification)

    if (Platform.OS === 'android') {
      inNotification.android.setChannelId('damogo-general') // Android Only. Should match the channel created previously.
      inNotification.android.setSmallIcon('ic_launcher') // Android Only.
    }
    // inNotification.ios.setBadge(2);  // IOS Only.

    firebase.notifications().displayNotification(inNotification)
  }

  unpackNotification(
    inNotification: Notification,
    navigation: NotificationsNavigation
  ) {
    Config.log(
      3,
      'Notifications: unpackNotification: inNotification:',
      inNotification
    )
    console.log('Config profile ', Config.profile)
    if (typeof inNotification !== 'undefined' && inNotification !== null) {
      /* eslint no-underscore-dangle: 0 */

      if (inNotification.data && inNotification.data.type) {
        if (inNotification.data.type === 'NEWORDER') {
          const totalOrdersQty = toNumber(
            inNotification.data.total_order_qty,
            Config.reservedCount
          )
          if (isPilot()) {
            Config.reservedCount = totalOrdersQty
          } else {
            Config.numNewSold = totalOrdersQty
          }
          const titleKey = isPilot()
            ? 'notificationsReservedOfferTitle'
            : 'notificationsSoldOfferTitle'
          const textKey = isPilot()
            ? 'notificationsReservedOfferText'
            : 'notificationsSoldOfferText'
          Alert.alert(Config.i18n(titleKey), Config.i18n(textKey), [
            {
              text: Config.i18n('alertCancel'),
              onPress: () => {
                Config.log(
                  5,
                  'Notifications: unpackNotification: alert: CANCELLED.'
                )
                Config.notifyNewSoldUpdatedListeners()
                // ApiConn.getNumSoldOffers()
              }
            },
            {
              text: Config.i18n('alertOk'),
              onPress: () => {
                ApiConn.getListOfOffers(new Date(), []) // Force getting new orders.

                navigation.navigate(
                  'AllOffers',
                  {
                    profile: Config.profile as StoreProfile
                  }
                  // "OrderDetail",
                  // {
                  //     store_id: inNotification._data.store_id,
                  //     product_id: inNotification._data.product_id,
                  //     order_id: inNotification._data.order_id,
                  // }
                )
              }
            }
          ])
        } // type === "NEWSALE"
        // else if (inNotification._data.type === "CANCELLED") {
        //     Alert.alert(
        //         Config.i18n("notificationsCancelledTitle"),
        //         Config.i18n("notificationsCancelledText"),
        //         [
        //             {
        //                 text: Config.i18n("alertCancel"),
        //                 onPress: () => Config.log(5, 'Notifications: unpackNotification: alert: CANCELLED.')
        //             },
        //             {
        //                 text: Config.i18n("notificationsCancelledButton"),
        //                 onPress: () => {
        //                     // console.log('what is going on?', this.props.navigation);
        //                     // navigatorService.navigate('TalkOrAlarm', {
        //                     //     imagePath,
        //                     //     rtsp
        //                     // })
        //                     Config.mainNavigation.navigate(
        //                         "OrderDetail",
        //                         {
        //                             store_id: inNotification._data.store_id,
        //                             product_id: inNotification._data.product_id,
        //                             order_id: inNotification._data.order_id,
        //                         })
        //                 }
        //             }
        //         ],
        //     );
        // }  // type === "CANCELLED"
      } // _data
    }
  }
}

export default new Notifications()
